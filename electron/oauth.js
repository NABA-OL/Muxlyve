/*
 * Propiedad de BlacKraken Solutions <blackraken.com>
 * Desarrollado por: NABAOL
 * Fecha de creación: 2026-07-01
 * Correo: nabaol.dev@gmail.com
 * Copyright (c) 2026 BlacKraken Solutions. Todos los derechos reservados.
 */
import { BrowserWindow, safeStorage, app, session, net } from 'electron';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { createHash, randomBytes } from 'node:crypto';
import path from 'node:path';
import { startTwitchChat, stopTwitchChat, startYoutubeChat, stopYoutubeChat, startKickChat, stopKickChat, setKickFetchImpl, getYoutubeLiveChatId } from '../src/chat.js';
import { shouldAttemptRefresh, recordRefreshFailure, clearRefreshFailure, isSessionExpired } from '../src/refreshGuard.js';
import { setViewerCounts } from '../src/viewers.js';
import { setChatModeHandler, setChatSendHandler, setChatPinHandler, setChatUnpinHandler, setChatGetPinnedHandler, setChatBanHandler } from '../src/chatmod.js';
import { tMap } from '../src/i18n.js';

// Los resultados de este módulo llegan al renderer directo (IPC) o vía el puente HTTP de
// chatmod.js — ninguno de los dos pasa por translateHtml() de src/panel.js (eso solo
// traduce el HTML servido), así que hay que traducir acá mismo, en la fuente. Mismo
// diccionario que usa el panel, mismo criterio: APP_LANG se lee en el momento (no al
// importar), igual que el resto de este archivo — ver nota en CLAUDE.md.
function t(text) {
  if (process.env.APP_LANG === 'es' || !process.env.APP_LANG) return text;
  return tMap[text] || text;
}

// El lookup de chatroom de Kick (ver src/chat.js) necesita el stack de red de Chromium
// para no chocar con el bloqueo de Cloudflare — net.fetch corre por ahí, el fetch global
// de Node no.
setKickFetchImpl(net.fetch);

const PLATFORMS = {
  twitch: {
    name: 'Twitch',
    authUrl: 'https://id.twitch.tv/oauth2/authorize',
    tokenUrl: 'https://id.twitch.tv/oauth2/token',
    // channel:manage:broadcast → título global (setStreamTitle).
    // moderator:manage:chat_settings → modo lento / solo emotes (setTwitchChatMode).
    // user:write:chat → enviar mensaje como el streamer (sendChatMessage).
    // moderator:manage:chat_messages → fijar mensaje (pinTwitchMessage).
    // moderator:manage:banned_users → timeout/ban (banTwitchUser, Fase 5 del lote 2).
    // Cambiar el scope invalida los tokens ya emitidos — quien ya conectó Twitch antes de
    // esto necesita reconectar.
    scope: 'user:read:email channel:read:subscriptions channel:read:stream_key channel:manage:broadcast moderator:manage:chat_settings user:write:chat moderator:manage:chat_messages moderator:manage:banned_users',
    pkce: true,
    envKey: 'TWITCH',
    // Twitch solo acepta https:// o http://localhost — usa localhost interceptado por Electron
    useLocalhost: true,
  },
  youtube: {
    name: 'YouTube',
    authUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
    tokenUrl: 'https://oauth2.googleapis.com/token',
    // youtube.force-ssl → banear/silenciar (banYoutubeUser) y enviar mensaje
    // (sendYoutubeMessage) — aprobado por Google, ver YOUTUBE_MODERATION_PENDING abajo.
    // Cambiar el scope invalida los tokens ya emitidos — quien ya conectó YouTube antes de
    // esto necesita reconectar.
    scope: 'https://www.googleapis.com/auth/youtube.readonly https://www.googleapis.com/auth/youtube.force-ssl',
    pkce: false,
    envKey: 'GOOGLE',
    // Google NO acepta esquemas personalizados (muxlyve://) para clientes tipo "Aplicación
    // de escritorio" — a diferencia de RFC 8252, exige loopback (http://localhost:PUERTO).
    // Confirmado por error real de Google: "Error 400: invalid_request,
    // redirect_uri=muxlyve://oauth/youtube".
    useLocalhost: true,
  },
  kick: {
    name: 'Kick',
    authUrl: 'https://id.kick.com/oauth/authorize',
    tokenUrl: 'https://id.kick.com/oauth/token',
    // user:read → perfil. channel:read → slug del canal (necesario para el chat, que va
    // aparte por Pusher sin usar este token en absoluto — ver src/chat.js).
    // channel:write → título global (setStreamTitle).
    // chat:write → enviar mensaje como el streamer (sendChatMessage).
    // Cambiar el scope invalida los tokens ya emitidos — quien ya conectó Kick antes de
    // esto necesita reconectar.
    scope: 'user:read channel:read channel:write chat:write',
    pkce: true,
    // Cliente confidencial pese a usar PKCE — igual que Twitch, exige client_secret.
    envKey: 'KICK',
    useLocalhost: true,
  },
  tiktok: {
    name: 'TikTok',
    authUrl: 'https://www.tiktok.com/v2/auth/authorize/',
    tokenUrl: 'https://open.tiktokapis.com/v2/oauth/token/',
    // user.info.basic → avatar/nombre. user.info.profile → username (@handle) real, sin
    // esto solo se puede mostrar display_name. Verificado 2026-08-22 contra
    // developers.tiktok.com/doc/tiktok-api-scopes — NO existe scope de live streaming
    // (ver CLAUDE.md, "TikTok Live API" no es un producto público real pese a que un
    // guide de IA lo mencionaba). Esta conexión es solo para mostrar la cuenta — la clave
    // RTMP sigue siendo manual, TikTok no la expone por API.
    // OJO: a diferencia de las demás, TikTok separa los scopes con COMA, no con espacio.
    scope: 'user.info.basic,user.info.profile',
    pkce: true,
    // TikTok usa nombres de parámetro NO estándar: client_key/client_secret en vez de
    // client_id/client_secret (RFC normal) — ver clientIdParam más abajo, connect()/
    // exchangeCode()/refreshAccessToken() lo respetan. Cliente confidencial: siempre
    // exige client_secret, igual que Kick.
    clientIdParam: 'client_key',
    // TikTok exige PKCE con code_challenge en HEX de SHA256 — el único de los cuatro que
    // NO usa base64url (RFC 7636 estándar, el que usan Twitch/Kick). Confirmado contra
    // developers.tiktok.com/doc/login-kit-desktop: "You must use hex encoding of SHA256".
    pkceHex: true,
    envKey: 'TIKTOK',
    // Igual que Twitch/YouTube: exige localhost/127.0.0.1 con puerto, no esquema propio.
    useLocalhost: true,
  },
};

// Google aprobó youtube.force-ssl (scope en PLATFORMS.youtube) — correo del 2026-09-18,
// proyecto muxlyve-500619. El flag queda en false: banear/silenciar y enviar mensaje en
// YouTube funcionan también en producción empaquetada. Si algún día se vuelve a pedir
// verificación (scope nuevo o cambio en la pantalla de consentimiento), ponerlo en true.
const YOUTUBE_MODERATION_PENDING = false;
function youtubeModerationBlockedMsg() {
  return t('YouTube: moderación disponible en una próxima versión (en espera de aprobación de Google).');
}

function tokensPath() {
  return path.join(app.getPath('userData'), 'oauth-tokens.json');
}

function readTokens() {
  try {
    const p = tokensPath();
    if (!existsSync(p)) return {};
    const raw = readFileSync(p);
    const json = safeStorage.isEncryptionAvailable()
      ? safeStorage.decryptString(raw)
      : raw.toString('utf8');
    return JSON.parse(json);
  } catch {
    return {};
  }
}

function writeTokens(tokens) {
  const p = tokensPath();
  mkdirSync(path.dirname(p), { recursive: true });
  const json = JSON.stringify(tokens);
  const data = safeStorage.isEncryptionAvailable()
    ? safeStorage.encryptString(json)
    : Buffer.from(json);
  writeFileSync(p, data);
}

function b64url(buf) {
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

// hex=true (solo TikTok, ver PLATFORMS.tiktok.pkceHex): el code_challenge va en hex de
// SHA256 en vez del base64url estándar (RFC 7636) que usan Twitch/Kick.
function makePkce(hex) {
  const verifier = b64url(randomBytes(32));
  const digest = createHash('sha256').update(verifier).digest();
  const challenge = hex ? digest.toString('hex') : b64url(digest);
  return { verifier, challenge };
}

async function exchangeCode(platform, code, redirectUri, verifier) {
  const cfg = PLATFORMS[platform];

  const params = new URLSearchParams({
    [cfg.clientIdParam || 'client_id']: clientId(cfg),
    code,
    grant_type: 'authorization_code',
    redirect_uri: redirectUri,
  });
  if (cfg.pkce) params.set('code_verifier', verifier);
  // Twitch: si la app está registrada como "Confidential" (tiene Client Secret generado),
  // exige client_secret en el intercambio incluso usando PKCE — enviarlo cuando exista
  // cubre ambos tipos de cliente (Public/Confidential) sin romper ninguno.
  const secret = clientSecret(cfg);
  if (secret) params.set('client_secret', secret);

  const res = await fetch(cfg.tokenUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    console.error(`[oauth] ${cfg.name}: error en token endpoint (status ${res.status}): ${text}`);
    throw new Error(`${res.status}: ${text.slice(0, 300)}`);
  }
  return res.json();
}

// Para Twitch trae también la stream key (scope channel:read:stream_key) y arma la URL
// RTMP lista — así el usuario no tiene que ir a buscarla y pegarla a mano tras conectar.
async function fetchProfile(platform, accessToken) {
  try {
    const cfg = PLATFORMS[platform];
    if (platform === 'twitch') {
      const r = await fetch('https://api.twitch.tv/helix/users', {
        headers: { Authorization: `Bearer ${accessToken}`, 'Client-Id': clientId(cfg) },
      });
      if (!r.ok) return { username: null, rtmpUrl: null, login: null };
      const d = await r.json();
      const user = d.data?.[0];
      const username = user?.display_name || user?.login || null;
      const rtmpUrl = user?.id ? await fetchTwitchRtmpUrl(accessToken, cfg, user.id) : null;
      // broadcasterId: Helix exige el id numérico como query param para actualizar el
      // título (channels?broadcaster_id=), a diferencia de Kick que es implícito al token.
      return { username, rtmpUrl, login: user?.login || null, broadcasterId: user?.id || null };
    }
    if (platform === 'youtube') {
      const r = await fetch(
        'https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true',
        { headers: { Authorization: `Bearer ${accessToken}` } },
      );
      if (!r.ok) return { username: null, rtmpUrl: null };
      const d = await r.json();
      const username = d.items?.[0]?.snippet?.title || null;
      const rtmpUrl = await fetchYoutubeRtmpUrl(accessToken);
      return { username, rtmpUrl };
    }
    if (platform === 'kick') {
      const ru = await fetch('https://api.kick.com/public/v1/users', {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (!ru.ok) return { username: null, rtmpUrl: null, login: null };
      const du = await ru.json();
      const username = du.data?.[0]?.name || null;
      // broadcaster_user_id: lo exige POST /public/v1/chat al enviar como streamer
      // (sendChatMessage) — no se necesitaba antes, el título es implícito al token.
      const broadcasterId = du.data?.[0]?.user_id || null;
      // El chat (Pusher, ver src/chat.js) necesita el slug del canal, no el nombre para
      // mostrar — /public/v1/channels lo trae directo, más confiable que derivarlo del
      // nombre a mano (el slug no siempre es "nombre en minúsculas con guiones").
      let login = null;
      try {
        const rc = await fetch('https://api.kick.com/public/v1/channels', {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        if (rc.ok) {
          const dc = await rc.json();
          login = dc.data?.[0]?.slug || null;
        }
      } catch { /* silent */ }
      // Kick no tiene (todavía) un endpoint público documentado para stream key/RTMP vía
      // OAuth — a diferencia de Twitch/YouTube, acá no se autocompleta, el usuario la pega
      // a mano como siempre. El OAuth solo sirve para conectar cuenta + habilitar el chat.
      return { username, rtmpUrl: null, login, broadcasterId };
    }
    if (platform === 'tiktok') {
      const r = await fetch(
        'https://open.tiktokapis.com/v2/user/info/?fields=open_id,avatar_url,display_name,username',
        { headers: { Authorization: `Bearer ${accessToken}` } },
      );
      if (!r.ok) return { username: null, rtmpUrl: null };
      const d = await r.json();
      // TikTok NO tiene API pública de Live Streaming (verificado 2026-08-22 contra
      // developers.tiktok.com — sin scope, sin producto, no existe) — esta conexión es
      // solo para mostrar la cuenta. rtmpUrl siempre null, la clave sigue siendo manual.
      const username = d.data?.user?.username || d.data?.user?.display_name || null;
      return { username, rtmpUrl: null };
    }
  } catch { /* silent */ }
  return { username: null, rtmpUrl: null };
}

async function fetchTwitchRtmpUrl(accessToken, cfg, broadcasterId) {
  try {
    const r = await fetch(`https://api.twitch.tv/helix/streams/key?broadcaster_id=${broadcasterId}`, {
      headers: { Authorization: `Bearer ${accessToken}`, 'Client-Id': clientId(cfg) },
    });
    if (!r.ok) return null;
    const d = await r.json();
    const key = d.data?.[0]?.stream_key;
    return key ? `rtmp://live.twitch.tv/app/${key}` : null;
  } catch {
    return null;
  }
}

// Trae la clave RTMP "reutilizable" de YouTube Live vía liveStreams.list(mine=true).
// Solo existe si el usuario configuró "Ir en vivo" al menos una vez en YouTube Studio —
// si la lista viene vacía o el scope no alcanza (403), devuelve null y el usuario sigue
// el flujo manual de siempre, sin romper nada.
async function fetchYoutubeRtmpUrl(accessToken) {
  try {
    const r = await fetch(
      'https://www.googleapis.com/youtube/v3/liveStreams?part=cdn&mine=true',
      { headers: { Authorization: `Bearer ${accessToken}` } },
    );
    if (!r.ok) {
      console.log(`[oauth] YouTube: liveStreams.list no accesible (status ${r.status}) — probablemente falta scope o el usuario nunca configuró "Ir en vivo".`);
      return null;
    }
    const d = await r.json();
    console.log(`[oauth] YouTube: liveStreams.list respondió OK, ${d.items?.length || 0} stream(s) encontrado(s).`);
    // DEBUG TEMPORAL (2026-08-22) — para decidir cómo distinguir la clave Primaria de la
    // Vertical (dual streaming, YouTube Studio) cuando la cuenta tiene ambas. Volcar el
    // JSON completo de una vez con una cuenta real de 2 claves, en vez de adivinar contra
    // doc que todavía no cubre esta feature. Quitar despues de leer el resultado.
    if (d.items?.length > 1) {
      console.log('[oauth] YouTube: DEBUG — liveStreams.list con más de 1 item, volcando completo:');
      console.log(JSON.stringify(d.items, null, 2));
    }
    const info = d.items?.[0]?.cdn?.ingestionInfo;
    if (!info?.streamName || !info?.ingestionAddress) {
      console.log('[oauth] YouTube: sin ingestionInfo — probablemente nunca configuraste "Ir en vivo" en YouTube Studio.');
      return null;
    }
    return `${info.ingestionAddress}/${info.streamName}`;
  } catch (err) {
    console.log(`[oauth] YouTube: fetchYoutubeRtmpUrl lanzó excepción: ${err.message}`);
    return null;
  }
}

// BUNDLED se genera en build time (scripts/generate-oauth-credentials.mjs) a partir de .env,
// en electron/oauth-credentials.js — gitignored, nunca se commitea. Sin ese archivo (dev sin
// build empaquetado) queda vacío y se usa process.env directo (dotenv en `npm run electron`).
let BUNDLED = { TWITCH_CLIENT_ID: '', GOOGLE_CLIENT_ID: '', GOOGLE_CLIENT_SECRET: '' };
try {
  ({ BUNDLED } = await import('./oauth-credentials.js'));
} catch {
  // No generado — normal en dev.
}

// process.env se lee en tiempo de llamada (no en import) para que userData/.env ya esté cargado.
function clientId(cfg) {
  const key = cfg.envKey || 'UNKNOWN';
  return process.env[`${key}_CLIENT_ID`] || BUNDLED[`${key}_CLIENT_ID`] || '';
}
function clientSecret(cfg) {
  const key = cfg.envKey || 'UNKNOWN';
  return process.env[`${key}_CLIENT_SECRET`] || BUNDLED[`${key}_CLIENT_SECRET`] || '';
}

const REDIRECT_SCHEME = 'muxlyve';

function getRedirectUri(cfg, platform, panelPort) {
  // Twitch exige match EXACTO de string con lo registrado en su consola — usa 'localhost'
  // literal, no '127.0.0.1' (aunque resuelvan al mismo loopback, Twitch los trata distinto).
  return cfg.useLocalhost
    ? `http://localhost:${panelPort}/oauth/${platform}`
    : `${REDIRECT_SCHEME}://oauth/${platform}`;
}

export async function connect(platform, panelPort) {
  const cfg = PLATFORMS[platform];
  if (!cfg) return { ok: false, error: `Plataforma desconocida: ${platform}` };

  const id = clientId(cfg);
  if (!id) {
    return { ok: false, error: `Client ID de ${cfg.name} no configurado. Contacta soporte.` };
  }

  const rUri = getRedirectUri(cfg, platform, panelPort);
  console.log(`[oauth] ${cfg.name}: redirect_uri enviado = ${rUri} — debe coincidir EXACTO con lo registrado en la consola del proveedor.`);
  const state = b64url(randomBytes(16));
  const pkcePair = cfg.pkce ? makePkce(cfg.pkceHex) : null;

  const params = new URLSearchParams({
    [cfg.clientIdParam || 'client_id']: id,
    redirect_uri: rUri,
    response_type: 'code',
    scope: cfg.scope,
    state,
  });
  if (pkcePair) {
    params.set('code_challenge', pkcePair.challenge);
    params.set('code_challenge_method', 'S256');
  } else {
    params.set('access_type', 'offline');
    params.set('prompt', 'consent');
  }

  return new Promise((resolve) => {
    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      try { if (!popup.isDestroyed()) popup.close(); } catch {}
      resolve(result);
    };

    const ses = session.fromPartition(`oauth-${platform}-${Date.now()}`, { cache: false });

    const popup = new BrowserWindow({
      width: 520, height: 700,
      title: `Conectar ${cfg.name}`,
      autoHideMenuBar: true,
      webPreferences: { session: ses, contextIsolation: true, nodeIntegration: false },
    });

    // Intercepta la redirección (http://127.0.0.1 para Twitch, muxlyve:// para otros).
    // Twitch redirige tras el login con un 302 del lado servidor — Electron lo reporta
    // vía 'will-redirect', no 'will-navigate' (ese solo cubre navegaciones iniciadas por
    // usuario/JS). Sin este listener, el popup queda colgado en blanco tras el login.
    // Se escuchan AMBOS eventos porque no siempre se sabe cuál disparará Twitch — pero
    // un mismo redirect puede disparar los dos, y el 'code' de OAuth es de un solo uso:
    // procesarlo dos veces invalida el segundo intento aunque el primero haya sido válido.
    let handled = false;
    const handleRedirect = (event, url) => {
      if (handled || !url.startsWith(rUri)) return;
      handled = true;
      event.preventDefault();
      const u = new URL(url);
      const code = u.searchParams.get('code');
      const oauthError = u.searchParams.get('error');
      const returnedState = u.searchParams.get('state');

      if (oauthError) return finish({ ok: false, error: `OAuth rechazado: ${oauthError}` });
      if (!code || returnedState !== state) {
        return finish({ ok: false, error: t('Respuesta inválida (state mismatch).') });
      }

      exchangeCode(platform, code, rUri, pkcePair?.verifier)
        .then(async (tok) => {
          const { username, rtmpUrl, login, broadcasterId } = await fetchProfile(platform, tok.access_token);
          const all = readTokens();
          all[platform] = {
            access_token: tok.access_token,
            refresh_token: tok.refresh_token || null,
            expires_at: tok.expires_in ? Date.now() + tok.expires_in * 1000 : null,
            username,
            login: login || null,
            broadcasterId: broadcasterId || null,
          };
          writeTokens(all);
          clearRefreshFailure(platform);
          if (platform === 'twitch' && login) startTwitchChat(login);
          if (platform === 'youtube') startYoutubeChat(() => getValidToken('youtube'));
          if (platform === 'kick' && login) startKickChat(login, username);
          finish({ ok: true, username, rtmpUrl });
        })
        .catch((err) => finish({ ok: false, error: err.message }));
    };
    popup.webContents.on('will-navigate', handleRedirect);
    popup.webContents.on('will-redirect', handleRedirect);

    popup.on('closed', () => finish({ ok: false, error: t('Ventana cerrada.') }));
    popup.loadURL(`${cfg.authUrl}?${params}`);
  });
}

export function disconnect(platform) {
  const all = readTokens();
  delete all[platform];
  writeTokens(all);
  clearRefreshFailure(platform);
  if (platform === 'twitch') stopTwitchChat();
  if (platform === 'youtube') stopYoutubeChat();
  if (platform === 'kick') stopKickChat();
  return { ok: true };
}

// Reanuda el chat si ya había una sesión guardada de antes (la app se cerró y volvió a
// abrir) — se llama una vez al arrancar, desde main.js.
export function resumeChatIfConnected() {
  const tokens = readTokens();
  if (tokens.twitch?.login) startTwitchChat(tokens.twitch.login);
  if (tokens.youtube) startYoutubeChat(() => getValidToken('youtube'));
  if (tokens.kick?.login) startKickChat(tokens.kick.login, tokens.kick.username);
}

// Una sola petición de refresco a la vez por plataforma: Twitch y Kick rotan el refresh_token
// (cada uno sirve una vez), así que dos refrescos simultáneos — el polling de espectadores y
// un cambio de título, por ejemplo — hacían que el segundo invalidara la sesión del primero.
const refreshInFlight = new Map();
function refreshAccessToken(platform) {
  if (!shouldAttemptRefresh(platform)) return Promise.resolve(null);
  const running = refreshInFlight.get(platform);
  if (running) return running;
  const pending = requestTokenRefresh(platform).finally(() => refreshInFlight.delete(platform));
  refreshInFlight.set(platform, pending);
  return pending;
}

async function requestTokenRefresh(platform) {
  const cfg = PLATFORMS[platform];
  const all = readTokens();
  const tok = all[platform];
  if (!tok?.refresh_token) return null;
  try {
    const params = new URLSearchParams({
      [cfg.clientIdParam || 'client_id']: clientId(cfg),
      refresh_token: tok.refresh_token,
      grant_type: 'refresh_token',
    });
    const secret = clientSecret(cfg);
    if (secret) params.set('client_secret', secret);
    const res = await fetch(cfg.tokenUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
    });
    if (!res.ok) {
      const { permanent, first } = recordRefreshFailure(platform, res.status);
      if (first) {
        // El cuerpo del error trae el motivo (invalid_grant, invalid_client…); no incluye secretos.
        const detail = (await res.text().catch(() => '')).slice(0, 200);
        console.error(`[oauth] ${cfg.name}: fallo al refrescar token (status ${res.status})${detail ? ' — ' + detail : ''}.` +
          (permanent ? ` La sesión de ${cfg.name} venció o fue revocada: reconecta la cuenta desde el panel. No se reintentará hasta entonces.` : ' Se reintentará en unos minutos.'));
      }
      return null;
    }
    clearRefreshFailure(platform);
    const data = await res.json();
    all[platform] = {
      ...tok,
      access_token: data.access_token,
      // Google no siempre reenvía un refresh_token nuevo al refrescar — conserva el viejo.
      refresh_token: data.refresh_token || tok.refresh_token,
      expires_at: data.expires_in ? Date.now() + data.expires_in * 1000 : null,
    };
    writeTokens(all);
    return all[platform].access_token;
  } catch (err) {
    if (recordRefreshFailure(platform, 0).first) {
      console.error(`[oauth] ${cfg.name}: excepción al refrescar token —`, err.message);
    }
    return null;
  }
}

// Usado por el polling de chat de YouTube — refresca proactivamente si el access_token
// está por vencer (margen de 2 min) en vez de esperar a que la API devuelva 401.
export async function getValidToken(platform) {
  const tok = readTokens()[platform];
  if (!tok?.access_token) return null;
  const nearExpiry = tok.expires_at && Date.now() > tok.expires_at - 120000;
  return nearExpiry ? refreshAccessToken(platform) : tok.access_token;
}

// Chequeo previo a salir en vivo — para cada plataforma conectada, confirma que el
// access_token siga siendo válido (refrescándolo si estaba por vencer, mismo criterio
// que getValidToken() ya usa para el polling de chat de YouTube). true = token vivo,
// false = se cayó la sesión y hay que reconectar desde el panel antes de confiar en esa
// plataforma para el stream.
export async function checkLiveTokens() {
  const all = readTokens();
  const result = {};
  for (const p of ['twitch', 'youtube', 'kick']) {
    if (!all[p]) continue; // no conectado, no aplica
    result[p] = !!(await getValidToken(p));
  }
  return result;
}

export function getStatus() {
  const all = readTokens();
  const result = {};
  for (const p of ['twitch', 'youtube', 'kick', 'tiktok']) {
    const t = all[p];
    // Sesión vencida (refresh_token muerto): se muestra como desconectada para que el panel
    // ofrezca "Conectar" en vez de aparentar una cuenta que ya no responde.
    result[p] = t && !isSessionExpired(p)
      ? { connected: true, username: t.username || null }
      : { connected: false, expired: !!t };
  }
  return result;
}

export function getToken(platform) {
  return readTokens()[platform] || null;
}

// Título global — aplica el mismo título a las plataformas conectadas que lo soportan.
const TITLE_SYNC_PLATFORMS = ['twitch', 'kick', 'youtube'];

// Busca la categoría por nombre y devuelve el id — Twitch/Kick exigen un id numérico
// interno, no aceptan el nombre libre en el PATCH del canal.
async function findTwitchCategoryId(category, token) {
  const res = await fetch(`https://api.twitch.tv/helix/search/categories?query=${encodeURIComponent(category)}&first=1`, {
    headers: { Authorization: `Bearer ${token}`, 'Client-Id': clientId(PLATFORMS.twitch) },
  });
  if (!res.ok) return null;
  const d = await res.json();
  return d.data?.[0]?.id || null;
}

async function findKickCategoryId(category, token) {
  const res = await fetch(`https://api.kick.com/public/v2/categories?name[]=${encodeURIComponent(category)}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return null;
  const d = await res.json();
  return d.data?.[0]?.id || null;
}

async function setTwitchTitle(title, category) {
  const cfg = PLATFORMS.twitch;
  const tok = readTokens().twitch;
  if (!tok?.broadcasterId) return { ok: false, error: t('Falta broadcasterId — reconecta Twitch.') };
  const token = await getValidToken('twitch');
  if (!token) return { ok: false, error: t('Sesión de Twitch inválida — reconecta.') };
  // Solo se manda lo que realmente cambió — mandar title:'' borraría el título existente.
  const body = {};
  if (title) body.title = title;
  if (category) {
    const gameId = await findTwitchCategoryId(category, token);
    if (!gameId) return { ok: false, error: process.env.APP_LANG === 'es' || !process.env.APP_LANG ? `Categoría "${category}" no encontrada en Twitch.` : `Category "${category}" not found on Twitch.` };
    body.game_id = gameId;
  }
  if (!Object.keys(body).length) return { ok: false, error: t('Nada que actualizar.') };
  const res = await fetch(`https://api.twitch.tv/helix/channels?broadcaster_id=${tok.broadcasterId}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Client-Id': clientId(cfg),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    return { ok: false, error: `Twitch ${res.status}: ${text.slice(0, 200)}` };
  }
  return { ok: true };
}

async function setKickTitle(title, category) {
  const token = await getValidToken('kick');
  if (!token) return { ok: false, error: t('Sesión de Kick inválida — reconecta.') };
  const body = {};
  if (title) body.stream_title = title;
  if (category) {
    const categoryId = await findKickCategoryId(category, token);
    if (!categoryId) return { ok: false, error: process.env.APP_LANG === 'es' || !process.env.APP_LANG ? `Categoría "${category}" no encontrada en Kick.` : `Category "${category}" not found on Kick.` };
    body.category_id = categoryId;
  }
  if (!Object.keys(body).length) return { ok: false, error: t('Nada que actualizar.') };
  const res = await fetch('https://api.kick.com/public/v1/channels', {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    return { ok: false, error: `Kick ${res.status}: ${text.slice(0, 200)}` };
  }
  return { ok: true };
}

async function findActiveYoutubeBroadcastId(token) {
  const res = await fetch(
    'https://www.googleapis.com/youtube/v3/liveBroadcasts?part=id&broadcastStatus=active&broadcastType=all',
    { headers: { Authorization: `Bearer ${token}` } },
  );
  if (!res.ok) return null;
  const d = await res.json();
  return d.items?.[0]?.id || null;
}

// YouTube no busca categoría por nombre libre como Twitch/Kick — tiene una taxonomía FIJA
// y chica (~15-30 categorías oficiales tipo "Gaming", "Music", "Entertainment", no juegos
// puntuales) con un id numérico por categoría. Match por nombre exacto primero, si no por
// coincidencia parcial — si el usuario escribió el nombre de un juego puntual (uso típico
// con Twitch/Kick) lo más probable es que no matchee nada acá, y eso es correcto: YouTube
// de verdad no tiene esa categoría, mejor avisar que inventar una cercana.
async function findYoutubeCategoryId(category, token) {
  // BUG real (2026-08-27): sin `hl`, YouTube devuelve snippet.title SIEMPRE en inglés
  // ("Gaming"), sin importar regionCode — por eso "Videojuegos" nunca matcheaba ni exacto
  // ni parcial. `hl` sí controla el idioma de display — se pide en el idioma ACTUAL de la
  // app, no hardcoded a es/en: Muxlyve soporta 4 (SUPPORTED_APP_LANGS en electron/main.js:
  // es/en/fr/pt) y los 4 pueden fallar igual si no matchean el idioma real de la consulta.
  const APP_LANGS = ['es', 'en', 'fr', 'pt'];
  const hl = APP_LANGS.includes(process.env.APP_LANG) ? process.env.APP_LANG : 'es';
  const res = await fetch(`https://www.googleapis.com/youtube/v3/videoCategories?part=snippet&regionCode=US&hl=${hl}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return null;
  const d = await res.json();
  const items = d.items || [];
  const needle = category.trim().toLowerCase();
  const exact = items.find((it) => it.snippet?.title?.toLowerCase() === needle);
  if (exact) return exact.id;
  const partial = items.find((it) => {
    const name = it.snippet?.title?.toLowerCase() || '';
    return name.includes(needle) || needle.includes(name);
  });
  return partial?.id || null;
}

async function setYoutubeTitle(title, category) {
  if (YOUTUBE_MODERATION_PENDING && app.isPackaged) return { ok: false, error: youtubeModerationBlockedMsg() };
  if (!title && !category) return { ok: false, error: t('Nada que actualizar.') };
  const token = await getValidToken('youtube');
  if (!token) return { ok: false, error: t('Sesión de YouTube inválida — reconecta.') };
  const videoId = await findActiveYoutubeBroadcastId(token);
  if (!videoId) return { ok: false, error: t('No hay transmisión activa en YouTube ahora mismo.') };
  let categoryId;
  if (category) {
    categoryId = await findYoutubeCategoryId(category, token);
    if (!categoryId) return { ok: false, error: process.env.APP_LANG === 'es' || !process.env.APP_LANG ? `Categoría "${category}" no encontrada en YouTube.` : `Category "${category}" not found on YouTube.` };
  }
  // videos.update (PUT) exige mandar TODO el snippet de nuevo, no solo el campo que
  // cambia — sin traer el snippet actual primero, esto pisaría categoryId/description
  // existentes con vacío. Se trae, se cambia solo lo que corresponde, se manda completo.
  const getRes = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${videoId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!getRes.ok) return { ok: false, error: t('No se pudo leer el video de YouTube.') };
  const getData = await getRes.json();
  const snippet = getData.items?.[0]?.snippet;
  if (!snippet) return { ok: false, error: t('No se pudo leer el video de YouTube.') };
  if (title) snippet.title = title;
  if (categoryId) snippet.categoryId = categoryId;
  const res = await fetch('https://www.googleapis.com/youtube/v3/videos?part=snippet', {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: videoId, snippet }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    return { ok: false, error: `YouTube ${res.status}: ${text.slice(0, 200)}` };
  }
  return { ok: true };
}

// Aplica título + categoría a todas las plataformas conectadas que lo soportan — devuelve
// un resultado por plataforma para que la UI muestre exactamente cuál falló, si alguna falla.
export async function setStreamTitle(title, category) {
  const tokens = readTokens();
  const results = {};
  for (const platform of TITLE_SYNC_PLATFORMS) {
    if (!tokens[platform]) continue; // no conectado — se omite en silencio, no es error
    try {
      results[platform] = platform === 'twitch' ? await setTwitchTitle(title, category)
        : platform === 'kick' ? await setKickTitle(title, category)
        : await setYoutubeTitle(title, category);
    } catch (err) {
      results[platform] = { ok: false, error: err.message };
    }
  }
  return results;
}

// ── Espectadores por plataforma ─────────────────────────────────────────────────────
// Solo lectura, no necesita scopes nuevos (channel:read/user:read ya alcanzan) — a
// diferencia del título o la moderación, esto SÍ se puede sumar YouTube sin tocar el
// scope pendiente de revisión de Google (youtube.readonly ya cubre streams.list).
const VIEWER_POLL_MS = 30000;

async function fetchTwitchViewers() {
  const tok = readTokens().twitch;
  if (!tok?.broadcasterId) return null;
  const token = await getValidToken('twitch');
  if (!token) return null;
  const res = await fetch(`https://api.twitch.tv/helix/streams?user_id=${tok.broadcasterId}`, {
    headers: { Authorization: `Bearer ${token}`, 'Client-Id': clientId(PLATFORMS.twitch) },
  });
  if (!res.ok) return null;
  const d = await res.json();
  const stream = d.data?.[0];
  return { live: !!stream, count: stream?.viewer_count ?? 0 };
}

async function fetchKickViewers() {
  const token = await getValidToken('kick');
  if (!token) return null;
  const res = await fetch('https://api.kick.com/public/v1/channels', {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return null;
  const d = await res.json();
  const stream = d.data?.[0]?.stream;
  return { live: !!stream?.is_live, count: stream?.viewer_count ?? 0 };
}

async function fetchYoutubeViewers() {
  const token = await getValidToken('youtube');
  if (!token) return null;
  try {
    const rb = await fetch(
      'https://www.googleapis.com/youtube/v3/liveBroadcasts?part=id&broadcastStatus=active&broadcastType=all',
      { headers: { Authorization: `Bearer ${token}` } },
    );
    if (!rb.ok) return null;
    const db = await rb.json();
    const videoId = db.items?.[0]?.id;
    if (!videoId) return { live: false, count: 0 };
    const rv = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?part=liveStreamingDetails&id=${videoId}`,
      { headers: { Authorization: `Bearer ${token}` } },
    );
    if (!rv.ok) return null;
    const dv = await rv.json();
    const n = dv.items?.[0]?.liveStreamingDetails?.concurrentViewers;
    return { live: true, count: n != null ? Number(n) : 0 };
  } catch { return null; }
}

async function pollViewerCounts() {
  const tokens = readTokens();
  const next = {};
  if (tokens.twitch) { const v = await fetchTwitchViewers(); if (v) next.twitch = v; }
  if (tokens.kick) { const v = await fetchKickViewers(); if (v) next.kick = v; }
  if (tokens.youtube) { const v = await fetchYoutubeViewers(); if (v) next.youtube = v; }
  setViewerCounts(next);
}

setInterval(pollViewerCounts, VIEWER_POLL_MS);
pollViewerCounts();

// ── Modo lento / solo emotes ─────────────────────────────────────────────────────────
// Solo Twitch — Kick no expone esto en su API pública (revisado: moderation.md documenta
// únicamente ban/unban, nada de ajustes de chat a nivel canal). YouTube tampoco se toca
// acá, mismo criterio que el título (scope más amplio, revisión de Google pendiente).
export async function setTwitchChatMode({ emoteOnly, slowSeconds, subscriberOnly }) {
  const tok = readTokens().twitch;
  if (!tok?.broadcasterId) return { ok: false, error: t('Falta broadcasterId — reconecta Twitch.') };
  const token = await getValidToken('twitch');
  if (!token) return { ok: false, error: t('Sesión de Twitch inválida — reconecta.') };
  const body = { emote_mode: !!emoteOnly, slow_mode: !!slowSeconds, subscriber_mode: !!subscriberOnly };
  if (slowSeconds) body.slow_mode_wait_time = slowSeconds;
  const res = await fetch(
    `https://api.twitch.tv/helix/chat/settings?broadcaster_id=${tok.broadcasterId}&moderator_id=${tok.broadcasterId}`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Client-Id': clientId(PLATFORMS.twitch),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    },
  );
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    return { ok: false, error: `Twitch ${res.status}: ${text.slice(0, 200)}` };
  }
  return { ok: true };
}
setChatModeHandler(setTwitchChatMode);

// ── Enviar mensaje como el streamer ─────────────────────────────────────────────────
// Mismo patrón que el título: aplica a las plataformas conectadas que lo soporten.
const CHAT_SEND_PLATFORMS = ['twitch', 'kick', 'youtube'];

async function sendTwitchMessage(text) {
  const tok = readTokens().twitch;
  if (!tok?.broadcasterId) return { ok: false, error: t('Falta broadcasterId — reconecta Twitch.') };
  const token = await getValidToken('twitch');
  if (!token) return { ok: false, error: t('Sesión de Twitch inválida — reconecta.') };
  const res = await fetch('https://api.twitch.tv/helix/chat/messages', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Client-Id': clientId(PLATFORMS.twitch),
      'Content-Type': 'application/json',
    },
    // El streamer manda como sí mismo: sender_id = broadcaster_id.
    body: JSON.stringify({ broadcaster_id: tok.broadcasterId, sender_id: tok.broadcasterId, message: text }),
  });
  if (!res.ok) {
    const t = await res.text().catch(() => '');
    return { ok: false, error: `Twitch ${res.status}: ${t.slice(0, 200)}` };
  }
  return { ok: true };
}

async function sendKickMessage(text) {
  const tok = readTokens().kick;
  const token = await getValidToken('kick');
  if (!token) return { ok: false, error: t('Sesión de Kick inválida — reconecta.') };
  const body = { content: text, type: 'user' };
  if (tok?.broadcasterId) body.broadcaster_user_id = tok.broadcasterId;
  const res = await fetch('https://api.kick.com/public/v1/chat', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    // 401/403: sesión vencida o token emitido sin el permiso chat:write — en ambos casos la
    // solución es la misma y el usuario no tiene cómo deducirla de un "403" a secas.
    if (res.status === 401 || res.status === 403) {
      return { ok: false, error: `${t('Kick rechazó el envío (sesión o permisos) — reconecta Kick desde el panel.')} (${res.status})` };
    }
    return { ok: false, error: `Kick ${res.status}: ${detail.slice(0, 200)}` };
  }
  // Kick puede responder 200 con is_sent:false (el mensaje no se publicó: modo lento, solo
  // seguidores, filtros del canal…). Antes se contaba como enviado y el usuario no veía nada.
  const sent = await res.json().then((d) => d?.data?.is_sent, () => undefined);
  if (sent === false) {
    return { ok: false, error: t('Kick no publicó el mensaje — revisa si tu chat tiene modo lento, solo seguidores o filtros activos.') };
  }
  return { ok: true };
}

// POST /youtube/v3/liveChat/messages — necesita el liveChatId del chat activo (el mismo
// que ya está sondeando src/chat.js, ver getYoutubeLiveChatId) y youtube.force-ssl.
async function sendYoutubeMessage(text) {
  if (YOUTUBE_MODERATION_PENDING && app.isPackaged) return { ok: false, error: youtubeModerationBlockedMsg() };
  const liveChatId = getYoutubeLiveChatId();
  if (!liveChatId) return { ok: false, error: t('No hay chat de YouTube activo ahora mismo.') };
  const token = await getValidToken('youtube');
  if (!token) return { ok: false, error: t('Sesión de YouTube inválida — reconecta.') };
  const res = await fetch('https://www.googleapis.com/youtube/v3/liveChat/messages?part=snippet', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ snippet: { liveChatId, type: 'textMessageEvent', textMessageDetails: { messageText: text } } }),
  });
  if (!res.ok) {
    const text2 = await res.text().catch(() => '');
    return { ok: false, error: `YouTube ${res.status}: ${text2.slice(0, 200)}` };
  }
  return { ok: true };
}

export async function sendChatMessage(text) {
  const tokens = readTokens();
  const results = {};
  for (const platform of CHAT_SEND_PLATFORMS) {
    if (!tokens[platform]) continue;
    try {
      results[platform] = platform === 'twitch' ? await sendTwitchMessage(text)
        : platform === 'kick' ? await sendKickMessage(text)
        : await sendYoutubeMessage(text);
    } catch (err) {
      results[platform] = { ok: false, error: err.message };
    }
    // Sin esto, un envío fallido solo vivía en un toast que desaparece: ni el usuario ni
    // "Reportar un problema" tenían rastro de qué plataforma falló ni por qué. No se loguea
    // el texto del mensaje, solo el motivo.
    if (!results[platform].ok) console.warn(`[chat-send] ${platform}: ${results[platform].error}`);
  }
  return results;
}
setChatSendHandler(sendChatMessage);

// ── Fijar mensaje ────────────────────────────────────────────────────────────────────
// Solo Twitch tiene esto como API pública real (scope moderator:manage:chat_messages).
// Kick sí lo tiene en su web, pero es un endpoint interno (api/internal/v1/...) no
// expuesto a apps de terceros — mismo caso que el modo lento/solo-emotes de Kick, ver
// AskUserQuestion anterior. YouTube no tiene nada de esto en su API pública
// (liveChatMessages solo trae list/insert/delete/transition, ningún pin).
// OJO: endpoint real es PUT /helix/chat/pins (no /chat/messages/pin, no POST) y los
// parámetros van por QUERY STRING, no en el body — la versión anterior de este código
// usaba una URL/método/transporte que Twitch nunca tuvo, por eso daba 404 en vez de
// funcionar. moderator_id es obligatorio y falta acá: mismo criterio que
// updateChatSettings() más arriba en este archivo — el streamer se modera a sí mismo,
// moderator_id = broadcasterId.
export async function pinTwitchMessage(messageId) {
  if (!messageId) return { ok: false, error: t('Mensaje sin id — no se puede fijar.') };
  const tok = readTokens().twitch;
  if (!tok?.broadcasterId) return { ok: false, error: t('Falta broadcasterId — reconecta Twitch.') };
  const token = await getValidToken('twitch');
  if (!token) return { ok: false, error: t('Sesión de Twitch inválida — reconecta.') };
  const params = new URLSearchParams({
    broadcaster_id: tok.broadcasterId,
    moderator_id: tok.broadcasterId,
    message_id: messageId,
  });
  const res = await fetch(`https://api.twitch.tv/helix/chat/pins?${params}`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`,
      'Client-Id': clientId(PLATFORMS.twitch),
    },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    return { ok: false, error: `Twitch ${res.status}: ${text.slice(0, 200)}` };
  }
  return { ok: true };
}
setChatPinHandler(pinTwitchMessage);

// DELETE /helix/chat/pins — mismos query params que pinTwitchMessage, message_id incluido
// (a diferencia de get, acá SÍ hace falta: identifica cuál desfijar).
export async function unpinTwitchMessage(messageId) {
  if (!messageId) return { ok: false, error: t('Mensaje sin id — no se puede desfijar.') };
  const tok = readTokens().twitch;
  if (!tok?.broadcasterId) return { ok: false, error: t('Falta broadcasterId — reconecta Twitch.') };
  const token = await getValidToken('twitch');
  if (!token) return { ok: false, error: t('Sesión de Twitch inválida — reconecta.') };
  const params = new URLSearchParams({
    broadcaster_id: tok.broadcasterId,
    moderator_id: tok.broadcasterId,
    message_id: messageId,
  });
  const res = await fetch(`https://api.twitch.tv/helix/chat/pins?${params}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
      'Client-Id': clientId(PLATFORMS.twitch),
    },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    return { ok: false, error: `Twitch ${res.status}: ${text.slice(0, 200)}` };
  }
  return { ok: true };
}
setChatUnpinHandler(unpinTwitchMessage);

// GET /helix/chat/pins sin message_id — trae el mensaje fijado ACTUAL (o data:[] si no hay
// nada). Se usa al conectar el chat para que el botón arranque en el estado real de
// Twitch, no en "nada fijado" a ciegas (ej. tras reiniciar la app con algo ya fijado).
export async function getTwitchPinnedMessage() {
  const tok = readTokens().twitch;
  if (!tok?.broadcasterId) return { ok: false, error: t('Falta broadcasterId — reconecta Twitch.') };
  const token = await getValidToken('twitch');
  if (!token) return { ok: false, error: t('Sesión de Twitch inválida — reconecta.') };
  const params = new URLSearchParams({ broadcaster_id: tok.broadcasterId, moderator_id: tok.broadcasterId });
  const res = await fetch(`https://api.twitch.tv/helix/chat/pins?${params}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Client-Id': clientId(PLATFORMS.twitch),
    },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    return { ok: false, error: `Twitch ${res.status}: ${text.slice(0, 200)}` };
  }
  const data = await res.json();
  return { ok: true, messageId: data.data?.[0]?.message_id || null };
}
setChatGetPinnedHandler(getTwitchPinnedMessage);

// POST /helix/moderation/bans — timeout (con duration, en segundos) o ban permanente
// (sin duration) del autor de un mensaje. Requiere scope moderator:manage:banned_users
// (ver PLATFORMS.twitch arriba) — quien conectó Twitch antes de que este scope se
// agregara va a necesitar reconectar, el error de Twitch en ese caso es 401 "Missing
// scope", que ya cae en el mensaje genérico de abajo (no hace falta un caso especial:
// el usuario ve el error y "reconectá Twitch" es la solución obvia igual que para
// cualquier otro 401 de scope faltante en este archivo).
export async function banTwitchUser(userId, duration, reason) {
  if (!userId) return { ok: false, error: t('Falta el user id — no se puede moderar.') };
  const tok = readTokens().twitch;
  if (!tok?.broadcasterId) return { ok: false, error: t('Falta broadcasterId — reconecta Twitch.') };
  const token = await getValidToken('twitch');
  if (!token) return { ok: false, error: t('Sesión de Twitch inválida — reconecta.') };
  const params = new URLSearchParams({ broadcaster_id: tok.broadcasterId, moderator_id: tok.broadcasterId });
  const data = { user_id: String(userId) };
  if (duration) data.duration = Number(duration);
  // 500 = tope real que exige Twitch para el campo reason.
  if (reason) data.reason = String(reason).slice(0, 500);
  const res = await fetch(`https://api.twitch.tv/helix/moderation/bans?${params}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Client-Id': clientId(PLATFORMS.twitch),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ data }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    return { ok: false, error: `Twitch ${res.status}: ${text.slice(0, 200)}` };
  }
  return { ok: true };
}
// POST /youtube/v3/liveChat/bans — channelId (no un id numérico como Twitch/Kick, YouTube
// identifica autores por canal) + type temporary/permanent + banDurationSeconds si aplica.
export async function banYoutubeUser(channelId, duration, reason) {
  if (YOUTUBE_MODERATION_PENDING && app.isPackaged) return { ok: false, error: youtubeModerationBlockedMsg() };
  if (!channelId) return { ok: false, error: t('Falta el channel id — no se puede moderar.') };
  const liveChatId = getYoutubeLiveChatId();
  if (!liveChatId) return { ok: false, error: t('No hay chat de YouTube activo ahora mismo.') };
  const token = await getValidToken('youtube');
  if (!token) return { ok: false, error: t('Sesión de YouTube inválida — reconecta.') };
  const snippet = {
    liveChatId,
    type: duration ? 'temporary' : 'permanent',
    bannedUserDetails: { channelId: String(channelId) },
  };
  if (duration) snippet.banDurationSeconds = Number(duration);
  const res = await fetch('https://www.googleapis.com/youtube/v3/liveChat/bans?part=snippet', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ snippet }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    return { ok: false, error: `YouTube ${res.status}: ${text.slice(0, 200)}` };
  }
  return { ok: true };
}

// Dispatcher por plataforma — a diferencia de sendChatMessage (que manda a TODAS las
// plataformas conectadas a la vez), el ban es sobre un mensaje puntual de UNA plataforma
// específica (el id de usuario de cada una es incompatible con las otras), así que acá sí
// hace falta saber cuál.
async function banChatUserDispatch(userId, duration, reason, platform) {
  if (platform === 'youtube') return banYoutubeUser(userId, duration, reason);
  return banTwitchUser(userId, duration, reason);
}
setChatBanHandler(banChatUserDispatch);
