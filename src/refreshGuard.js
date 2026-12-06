/*
 * Propiedad de BlacKraken Solutions <blackraken.com>
 * Desarrollado por: NABAOL
 * Fecha de creación: 2026-11-22
 * Correo: nabaol.dev@gmail.com
 * Copyright (c) 2026 BlacKraken Solutions. Todos los derechos reservados.
 */
// Decide cuándo vale la pena volver a intentar refrescar el token OAuth de una plataforma.
// Sin esto, un refresh_token muerto (vencido, revocado o ya usado) se reintentaba en cada
// ciclo del polling de espectadores (cada 30 s) para siempre: 120 líneas de error por hora que
// además llenan el buffer de "Reportar un problema" y empujan afuera lo útil.
//   - 400/401/403 del endpoint de token: el refresh_token no sirve y NO se arregla solo →
//     bloqueo permanente hasta que el usuario reconecte la cuenta (clearRefreshFailure).
//   - Red caída o 5xx: puede ser pasajero → pausa corta y se reintenta.
const PERMANENT_STATUSES = new Set([400, 401, 403]);
export const TRANSIENT_COOLDOWN_MS = 5 * 60 * 1000;

const failures = new Map(); // plataforma -> { permanent: boolean, until: number }

export function shouldAttemptRefresh(platform, now = Date.now()) {
  const f = failures.get(platform);
  if (!f) return true;
  if (f.permanent) return false;
  return now >= f.until;
}

// status 0 = excepción de red (sin respuesta HTTP). Devuelve si el bloqueo es permanente y si
// es la primera vez que se registra, para loguear una sola vez por episodio.
export function recordRefreshFailure(platform, status, now = Date.now()) {
  const permanent = PERMANENT_STATUSES.has(status);
  const first = !failures.has(platform);
  failures.set(platform, { permanent, until: now + TRANSIENT_COOLDOWN_MS });
  return { permanent, first };
}

export function clearRefreshFailure(platform) {
  failures.delete(platform);
}

export function isSessionExpired(platform) {
  return failures.get(platform)?.permanent === true;
}
