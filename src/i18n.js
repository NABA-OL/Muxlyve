/*
 * Propiedad de BlacKraken Solutions <blackraken.com>
 * Desarrollado por: NABAOL
 * Fecha de creación: 2026-07-01
 * Correo: nabaol.dev@gmail.com
 * Copyright (c) 2026 BlacKraken Solutions. Todos los derechos reservados.
 */
// Cada key en español mapea a un objeto { en, fr, pt } — antes era un mapa plano
// español->inglés; ahora soporta N idiomas. panel.js's translateHtml()/t() eligen la
// columna según APP_LANG, y si el idioma no está acá (o es 'es'), se sirve el español
// original tal cual (no hace falta una entrada "es" — la key YA es el español).
export const tMap = {
  // oauth.js — errores directos por IPC / puente chatmod.js (no pasan por translateHtml)
  'Respuesta inválida (state mismatch).': { en: 'Invalid response (state mismatch).', fr: 'Réponse invalide (state mismatch).', pt: 'Resposta inválida (state mismatch).' },
  'Ventana cerrada.': { en: 'Window closed.', fr: 'Fenêtre fermée.', pt: 'Janela fechada.' },
  'Falta broadcasterId — reconecta Twitch.': { en: 'Missing broadcasterId — reconnect Twitch.', fr: 'broadcasterId manquant — reconnecte Twitch.', pt: 'Falta broadcasterId — reconecte a Twitch.' },
  'Sesión de Twitch inválida — reconecta.': { en: 'Invalid Twitch session — reconnect.', fr: 'Session Twitch invalide — reconnecte-toi.', pt: 'Sessão da Twitch inválida — reconecte.' },
  'Nada que actualizar.': { en: 'Nothing to update.', fr: 'Rien à mettre à jour.', pt: 'Nada para atualizar.' },
  'Kick rechazó el envío (sesión o permisos) — reconecta Kick desde el panel.': { en: 'Kick rejected the message (session or permissions) — reconnect Kick from the panel.', fr: "Kick a refusé l'envoi (session ou autorisations) — reconnecte Kick depuis le panneau.", pt: 'O Kick recusou o envio (sessão ou permissões) — reconecte o Kick pelo painel.' },
  'Kick no publicó el mensaje — revisa si tu chat tiene modo lento, solo seguidores o filtros activos.': { en: "Kick didn't publish the message — check whether your chat has slow mode, followers-only or active filters.", fr: "Kick n'a pas publié le message — vérifie si ton chat a le mode lent, abonnés seulement ou des filtres actifs.", pt: 'O Kick não publicou a mensagem — verifique se seu chat tem modo lento, somente seguidores ou filtros ativos.' },
  'Sesión de Kick inválida — reconecta.': { en: 'Invalid Kick session — reconnect.', fr: 'Session Kick invalide — reconnecte-toi.', pt: 'Sessão da Kick inválida — reconecte.' },
  'Mensaje sin id — no se puede fijar.': { en: 'Message has no id — cannot pin.', fr: 'Message sans id — impossible à épingler.', pt: 'Mensagem sem id — não é possível fixar.' },
  '<html lang="es">': { en: '<html lang="en">', fr: '<html lang="fr">', pt: '<html lang="pt">' },
  'Muxlyve — Panel': { en: 'Muxlyve — Panel', fr: 'Muxlyve — Panneau', pt: 'Muxlyve — Painel' },
  'Muxlyve — Chat': { en: 'Muxlyve — Chat', fr: 'Muxlyve — Chat', pt: 'Muxlyve — Chat' },
  'Añadir destino personalizado': { en: 'Add custom destination', fr: 'Ajouter une destination personnalisée', pt: 'Adicionar destino personalizado' },
  '+ Añadir servidor RTMP': { en: '+ Add RTMP server', fr: '+ Ajouter un serveur RTMP', pt: '+ Adicionar servidor RTMP' },
  'Añadir': { en: 'Add', fr: 'Ajouter', pt: 'Adicionar' },
  'Reintentar': { en: 'Retry', fr: 'Réessayer', pt: 'Tentar novamente' },
  'Borrar': { en: 'Delete', fr: 'Supprimer', pt: 'Excluir' },
  'Guardar': { en: 'Save', fr: 'Enregistrer', pt: 'Salvar' },
  'Cambiar clave': { en: 'Change key', fr: 'Changer la clé', pt: 'Alterar chave' },
  'La clave debe tener 3-64 caracteres: letras, números, guion o guion bajo.': { en: 'The key must be 3-64 characters: letters, numbers, dash or underscore.', fr: 'La clé doit contenir 3 à 64 caractères : lettres, chiffres, tiret ou underscore.', pt: 'A chave deve ter de 3 a 64 caracteres: letras, números, hífen ou underline.' },
  'Conectando…': { en: 'Connecting…', fr: 'Connexion…', pt: 'Conectando…' },
  'En vivo': { en: 'Live', fr: 'En direct', pt: 'Ao vivo' },
  'esperando señal': { en: 'waiting for signal', fr: 'en attente du signal', pt: 'aguardando sinal' },
  'Vista en pausa (ventana en segundo plano)…': { en: 'Preview paused (window in background)…', fr: 'Aperçu en pause (fenêtre en arrière-plan)…', pt: 'Prévia pausada (janela em segundo plano)…' },
  'Título del stream': { en: 'Stream title', fr: 'Titre du stream', pt: 'Título da live' },
  '¿Qué vas a transmitir hoy?': { en: 'What are you streaming today?', fr: 'Que diffuses-tu aujourd\'hui ?', pt: 'O que você vai transmitir hoje?' },
  'Categoría / juego': { en: 'Category / game', fr: 'Catégorie / jeu', pt: 'Categoria / jogo' },
  'Conexión RTMP': { en: 'RTMP connection', fr: 'Connexion RTMP', pt: 'Conexão RTMP' },
  'Clave de retransmisión': { en: 'Stream key', fr: 'Clé de diffusion', pt: 'Chave de retransmissão' },
  'Desde otra máquina en tu red': { en: 'From another machine on your network', fr: 'Depuis un autre appareil sur ton réseau', pt: 'De outra máquina na sua rede' },
  'Moderación (solo Twitch — Kick no lo soporta por API)': { en: 'Moderation (Twitch only — Kick does not support this via API)', fr: 'Modération (Twitch uniquement — Kick ne le prend pas en charge via l\'API)', pt: 'Moderação (somente Twitch — a Kick não oferece suporte via API)' },
  'Abre Muxlyve al iniciar sesión': { en: 'Open Muxlyve on login', fr: 'Ouvrir Muxlyve à la connexion', pt: 'Abrir o Muxlyve ao fazer login' },
  'No abre la ventana — queda el ícono junto al reloj': { en: 'Does not open the window — icon stays in the system tray', fr: 'N\'ouvre pas la fenêtre — l\'icône reste dans la zone de notification', pt: 'Não abre a janela — o ícone fica na bandeja do sistema' },
  'El botón cerrar oculta la app en vez de salir — solo se cierra desde el ícono de bandeja': { en: 'The close button hides the app instead of quitting — only quits from the tray icon', fr: 'Le bouton fermer masque l\'appli au lieu de la quitter — elle ne se ferme que depuis l\'icône de la zone de notification', pt: 'O botão fechar oculta o app em vez de sair — só é possível sair pelo ícone da bandeja' },
  'Revisa si hay una versión nueva disponible': { en: 'Check for new updates', fr: 'Vérifie s\'il y a une nouvelle version disponible', pt: 'Verifica se há uma nova versão disponível' },
  'Duración del buffer': { en: 'Buffer duration', fr: 'Durée du buffer', pt: 'Duração do buffer' },
  'Envía un log de la app junto con tu descripción': { en: 'Send an app log along with your description', fr: 'Envoie un journal de l\'appli avec ta description', pt: 'Envia um log do app junto com sua descrição' },
  '¿Qué pasó?': { en: 'What happened?', fr: 'Que s\'est-il passé ?', pt: 'O que aconteceu?' },
  'Se adjuntan automáticamente los últimos logs, tu versión y sistema operativo — no incluye claves ni contraseñas.': { en: 'The latest logs, your version, and OS are automatically attached — passwords or keys are not included.', fr: 'Les derniers journaux, ta version et ton système d\'exploitation sont joints automatiquement — cela n\'inclut ni clés ni mots de passe.', pt: 'Os últimos logs, sua versão e sistema operacional são anexados automaticamente — não inclui chaves nem senhas.' },
  'Gestionar suscripción ↗': { en: 'Manage subscription ↗', fr: 'Gérer l\'abonnement ↗', pt: 'Gerenciar assinatura ↗' },
  'Podrás activar la app en otro equipo. Necesitarás tu clave para volver a activarla aquí.': { en: 'You will be able to activate the app on another device. You will need your key to activate it here again.', fr: 'Tu pourras activer l\'appli sur un autre appareil. Tu auras besoin de ta clé pour la réactiver ici.', pt: 'Você poderá ativar o app em outro dispositivo. Vai precisar da sua chave para ativá-lo aqui novamente.' },
  'Muxlyve es software propietario. Prohibida su distribución sin autorización.': { en: 'Muxlyve is proprietary software. Unauthorized distribution is prohibited.', fr: 'Muxlyve est un logiciel propriétaire. Toute distribution non autorisée est interdite.', pt: 'Muxlyve é um software proprietário. Distribuição não autorizada é proibida.' },
  '✕ falló': { en: '✕ failed', fr: '✕ échoué', pt: '✕ falhou' },
  '● Grabando — último ': { en: '● Recording — last ', fr: '● Enregistrement — dernier ', pt: '● Gravando — último ' },
  ' disponible': { en: ' available', fr: ' disponible', pt: ' disponível' },
  'Buffer inactivo.': { en: 'Buffer inactive.', fr: 'Buffer inactif.', pt: 'Buffer inativo.' },
  'Se detuvo la emisión.': { en: 'Stream stopped.', fr: 'Le stream s\'est arrêté.', pt: 'A transmissão foi interrompida.' },
  'OAuth próx.': { en: 'OAuth soon', fr: 'OAuth bientôt', pt: 'OAuth em breve' },
  '* Arrancará cuando empiece la transmisión.': { en: '* Will start when the stream begins.', fr: '* Démarrera quand le stream commencera.', pt: '* Vai começar quando a transmissão iniciar.' },
  'TikTok regenera la clave cada sesión (~2h).': { en: 'TikTok regenerates the key every session (~2h).', fr: 'TikTok régénère la clé à chaque session (~2h).', pt: 'O TikTok regenera a chave a cada sessão (~2h).' },
  'Conectado como ': { en: 'Connected as ', fr: 'Connecté en tant que ', pt: 'Conectado como ' },
  'tu cuenta': { en: 'your account', fr: 'ton compte', pt: 'sua conta' },
  // fr sin apóstrofe a propósito — se sirve dentro de toast('...', true), un string JS
  // entre comillas simples; ver nota más abajo sobre este mismo bug (apóstrofe rompe la
  // comilla del script servido).
  'Escribe un título o una categoría primero': { en: 'Write a title or category first', fr: 'Indique un titre ou une catégorie avant', pt: 'Escreva um título ou categoria primeiro' },
  'No disponible en esta versión.': { en: 'Not available in this version.', fr: 'Non disponible dans cette version.', pt: 'Não disponível nesta versão.' },
  // fr sin apóstrofe a propósito — se sirve dentro de (r && r.error) || '...' en el
  // <script> de CHAT_WINDOW_HTML (comillas simples).
  'No se pudo aplicar — ¿Twitch conectado?': { en: 'Could not apply — Twitch connected?', fr: 'Application impossible — Twitch est-il connecté ?', pt: 'Não foi possível aplicar — a Twitch está conectada?' },
  'Esperando mensajes…': { en: 'Waiting for messages…', fr: 'En attente de messages…', pt: 'Aguardando mensagens…' },
  'Ajustes': { en: 'Settings', fr: 'Paramètres', pt: 'Ajustes' },
  'Destinos': { en: 'Destinations', fr: 'Destinations', pt: 'Destinos' },
  'Reportar problema': { en: 'Report issue', fr: 'Signaler un problème', pt: 'Reportar problema' },
  'Enviar': { en: 'Send', fr: 'Envoyer', pt: 'Enviar' },
  'Cerrar': { en: 'Close', fr: 'Fermer', pt: 'Fechar' },
  'Cancelar': { en: 'Cancel', fr: 'Annuler', pt: 'Cancelar' },
  'Liberar licencia': { en: 'Release license', fr: 'Libérer la licence', pt: 'Liberar licença' },
  'Conectar': { en: 'Connect', fr: 'Connecter', pt: 'Conectar' },
  '— clave temporal': { en: '— temp key', fr: '— clé temporaire', pt: '— chave temporária' },
  'URL RTMP': { en: 'RTMP URL', fr: 'URL RTMP', pt: 'URL RTMP' },
  'clave temporal TikTok': { en: 'TikTok temp key', fr: 'clé temporaire TikTok', pt: 'chave temporária do TikTok' },
  'No encontrado': { en: 'Not found', fr: 'Introuvable', pt: 'Não encontrado' },
  'Error interno del panel.': { en: 'Internal panel error.', fr: 'Erreur interne du panneau.', pt: 'Erro interno do painel.' },
  '— no se pudo traer tu clave automáticamente (¿configuraste "Ir en vivo" en YouTube Studio al menos una vez?). Cópiala desde ahí y pégala abajo.': { en: '— could not fetch your key automatically (did you configure "Go Live" in YouTube Studio at least once?). Copy it from there and paste it below.', fr: '— impossible de récupérer ta clé automatiquement (as-tu configuré "Passer en direct" dans YouTube Studio au moins une fois ?). Copie-la depuis là-bas et colle-la ci-dessous.', pt: '— não foi possível buscar sua chave automaticamente (você já configurou "Ir ao vivo" no YouTube Studio pelo menos uma vez?). Copie-a de lá e cole abaixo.' },
  // fr sin apóstrofe a propósito — se sirve dentro de bodyHtml += '...' en panel.js.
  'TikTok no tiene login — consigue tu URL y clave así: ': { en: 'TikTok has no login — get your URL and key like this: ', fr: 'TikTok ne propose pas de connexion — récupère ton URL et ta clé comme ceci : ', pt: 'O TikTok não tem login — consiga sua URL e chave assim: ' },
  // fr sin apóstrofe a propósito — se sirve dentro de bodyHtml += '...' en panel.js.
  'muestre y pégalos abajo. Esa clave expira en unas horas — genérala justo antes de transmitir.': { en: 'shows up and paste them below. That key expires in a few hours — generate it right before streaming.', fr: 'apparaisse et colle-les ci-dessous. Cette clé expire dans quelques heures — génère-la juste avant de streamer.', pt: 'aparecer e cole-os abaixo. Essa chave expira em algumas horas — gere-a pouco antes de transmitir.' },
  '¿Borrar ': { en: 'Delete ', fr: 'Supprimer ', pt: 'Excluir ' },
  ' añadido': { en: ' added', fr: ' ajouté', pt: ' adicionado' },
  'Falló en ': { en: 'Failed on ', fr: 'Échec sur ', pt: 'Falhou em ' },
  // fr sin apóstrofe a propósito — se sirve dentro de confirm('...') en panel.js.
  '¿Liberar este equipo? La app se cerrará y necesitarás tu clave para volver a activarla.': { en: 'Release this device? The app will close and you will need your key to activate it again.', fr: 'Libérer cet appareil ? Muxlyve va se fermer et tu auras besoin de ta clé pour le réactiver.', pt: 'Liberar este dispositivo? O app vai fechar e você vai precisar da sua chave para ativá-lo novamente.' },
  // fr sin apóstrofe a propósito — se sirve dentro de toast('...', true) en panel.js.
  'YouTube: esta funcionalidad estará disponible en una próxima versión (en espera de aprobación de Google).': { en: 'YouTube: this feature will be available in a future version (awaiting Google approval).', fr: 'YouTube : cette fonctionnalité sera disponible dans une prochaine version (en attente de validation par Google).', pt: 'YouTube: esse recurso estará disponível em uma versão futura (aguardando aprovação do Google).' },
  'El nombre es obligatorio.': { en: 'Name is required.', fr: 'Le nom est obligatoire.', pt: 'O nome é obrigatório.' },
  'Nombre máximo ': { en: 'Max name ', fr: 'Nom maximum ', pt: 'Nome máximo ' },
  ' caracteres.': { en: ' characters.', fr: ' caractères.', pt: ' caracteres.' },
  'URL máxima ': { en: 'Max URL ', fr: 'URL maximum ', pt: 'URL máxima ' },
  'Para activar, la URL debe empezar por rtmp://, rtmps:// o srt:// y no ser un placeholder.': { en: 'To activate, the URL must start with rtmp://, rtmps:// or srt:// and not be a placeholder.', fr: 'Pour activer, l\'URL doit commencer par rtmp://, rtmps:// ou srt:// et ne pas être un espace réservé.', pt: 'Para ativar, a URL deve começar com rtmp://, rtmps:// ou srt:// e não ser um placeholder.' },
  'Mensaje vacío.': { en: 'Empty message.', fr: 'Message vide.', pt: 'Mensagem vazia.' },
  'Falta el id del mensaje.': { en: 'Missing message id.', fr: 'id du message manquant.', pt: 'Falta o id da mensagem.' },
  'Destino no encontrado.': { en: 'Destination not found.', fr: 'Destination introuvable.', pt: 'Destino não encontrado.' },
  'Falta el parámetro name.': { en: 'Missing name parameter.', fr: 'Paramètre name manquant.', pt: 'Falta o parâmetro name.' },
  'Falta el parámetro path.': { en: 'Missing path parameter.', fr: 'Paramètre path manquant.', pt: 'Falta o parâmetro path.' },
  'Origen no permitido.': { en: 'Origin not allowed.', fr: 'Origine non autorisée.', pt: 'Origem não permitida.' },
  'Host no permitido.': { en: 'Host not allowed.', fr: 'Hôte non autorisé.', pt: 'Host não permitido.' },
  'Esa clave es el valor por defecto inseguro; elige otra.': { en: 'That key is the insecure default; choose another one.', fr: 'Cette clé est la valeur par défaut non sécurisée ; choisis-en une autre.', pt: 'Essa chave é o valor padrão inseguro; escolha outra.' },
  'No hay transmisión activa.': { en: 'No active stream.', fr: 'Aucun stream actif.', pt: 'Nenhuma transmissão ativa.' },
  'Selector solo disponible en la app de escritorio.': { en: 'Selector only available in the desktop app.', fr: 'Sélecteur disponible uniquement dans l\'appli de bureau.', pt: 'Seletor disponível somente no app de desktop.' },
  // fr sin apóstrofe a propósito — se sirve dentro de toast('...', true) en panel.js.
  'Solo disponible en la app de escritorio': { en: 'Only available in the desktop app', fr: 'Application de bureau uniquement', pt: 'Disponível somente no app de desktop' },
  'No disponible': { en: 'Not available', fr: 'Non disponible', pt: 'Não disponível' },
  'No encontrado.': { en: 'Not found.', fr: 'Introuvable.', pt: 'Não encontrado.' },

  // ── Preferencias ──
  'Preferencias': { en: 'Settings', fr: 'Préférences', pt: 'Preferências' },
  'Iniciar con el sistema': { en: 'Start with the system', fr: 'Démarrer avec le système', pt: 'Iniciar com o sistema' },
  'Iniciar minimizado en la bandeja': { en: 'Start minimized in the tray', fr: 'Démarrer minimisé dans la zone de notification', pt: 'Iniciar minimizado na bandeja' },
  'Minimizar a la bandeja al cerrar': { en: 'Minimize to tray on close', fr: 'Réduire dans la zone de notification à la fermeture', pt: 'Minimizar para a bandeja ao fechar' },
  'Buscar actualizaciones': { en: 'Check for updates', fr: 'Rechercher des mises à jour', pt: 'Buscar atualizações' },
  'Buscando…': { en: 'Checking…', fr: 'Recherche…', pt: 'Buscando…' },
  'Buscar': { en: 'Check', fr: 'Rechercher', pt: 'Buscar' },
  'Sistema': { en: 'System', fr: 'Système', pt: 'Sistema' },
  'Modo oscuro': { en: 'Dark mode', fr: 'Mode sombre', pt: 'Modo escuro' },
  'Cambia entre tema claro y oscuro': { en: 'Switch between light and dark theme', fr: 'Bascule entre thème clair et sombre', pt: 'Alterna entre tema claro e escuro' },
  'Activar buffer': { en: 'Enable buffer', fr: 'Activer le buffer', pt: 'Ativar buffer' },
  'Grabador de clips': { en: 'Clip recorder', fr: 'Enregistreur de clips', pt: 'Gravador de clipes' },
  'Abrir carpeta de clips': { en: 'Open clips folder', fr: 'Ouvrir le dossier des clips', pt: 'Abrir pasta de clipes' },
  'Clips recientes': { en: 'Recent clips', fr: 'Clips récents', pt: 'Clipes recentes' },
  'Carpeta de destino de clips': { en: 'Clips destination folder', fr: 'Dossier de destination des clips', pt: 'Pasta de destino dos clipes' },
  'Predeterminada del sistema': { en: 'System default', fr: 'Par défaut du système', pt: 'Padrão do sistema' },
  'Elegir carpeta': { en: 'Choose folder', fr: 'Choisir un dossier', pt: 'Escolher pasta' },
  'Soporte': { en: 'Support', fr: 'Support', pt: 'Suporte' },
  'Reportar un problema': { en: 'Report an issue', fr: 'Signaler un problème', pt: 'Reportar um problema' },
  'Describe brevemente el problema…': { en: 'Briefly describe the issue…', fr: 'Décris brièvement le problème…', pt: 'Descreva brevemente o problema…' },
  'Enviar reporte': { en: 'Send report', fr: 'Envoyer le rapport', pt: 'Enviar relatório' },
  'Enviando…': { en: 'Sending…', fr: 'Envoi…', pt: 'Enviando…' },
  'Reportar': { en: 'Report', fr: 'Signaler', pt: 'Reportar' },

  // ── Licencia / Acerca de ──
  'Licencia': { en: 'License', fr: 'Licence', pt: 'Licença' },
  'Correo': { en: 'Email', fr: 'E-mail', pt: 'E-mail' },
  'Se renueva': { en: 'Renews', fr: 'Renouvellement', pt: 'Renova' },
  'Activado': { en: 'Activated', fr: 'Activé', pt: 'Ativado' },
  'Acerca de Muxlyve': { en: 'About Muxlyve', fr: 'À propos de Muxlyve', pt: 'Sobre o Muxlyve' },
  'Liberar este equipo': { en: 'Release this device', fr: 'Libérer cet appareil', pt: 'Liberar este dispositivo' },
  'Acerca de': { en: 'About', fr: 'À propos', pt: 'Sobre' },
  'Desarrollado por': { en: 'Developed by', fr: 'Développé par', pt: 'Desenvolvido por' },
  'Mensual': { en: 'Monthly', fr: 'Mensuel', pt: 'Mensal' },
  'Anual': { en: 'Annual', fr: 'Annuel', pt: 'Anual' },

  // ── Header / navegación ──
  'Cambiar tema': { en: 'Change theme', fr: 'Changer de thème', pt: 'Mudar tema' },
  'Conexiones': { en: 'Connections', fr: 'Connexions', pt: 'Conexões' },
  'Nivel de audio (L / R)': { en: 'Audio level (L / R)', fr: 'Niveau audio (G / D)', pt: 'Nível de áudio (E / D)' },
  'Escuchar la transmisión': { en: 'Listen to the stream', fr: 'Écouter la diffusion', pt: 'Ouvir a transmissão' },
  'Silenciar la transmisión': { en: 'Mute the stream', fr: 'Couper le son de la diffusion', pt: 'Silenciar a transmissão' },

  // ── Chat ──
  'Chat en vivo': { en: 'Live chat', fr: 'Chat en direct', pt: 'Chat ao vivo' },
  'Moderación (Twitch)': { en: 'Moderation (Twitch)', fr: 'Modération (Twitch)', pt: 'Moderação (Twitch)' },
  'Solo emotes': { en: 'Emote only', fr: 'Emotes uniquement', pt: 'Somente emotes' },
  'Solo suscriptores': { en: 'Subscribers only', fr: 'Abonnés uniquement', pt: 'Somente assinantes' },
  'Modo lento': { en: 'Slow mode', fr: 'Mode lent', pt: 'Modo lento' },
  'Segundos': { en: 'Seconds', fr: 'Secondes', pt: 'Segundos' },
  'Abrir en ventana aparte': { en: 'Open in separate window', fr: 'Ouvrir dans une fenêtre séparée', pt: 'Abrir em janela separada' },
  'Escribir en el chat': { en: 'Type in chat', fr: 'Écrire dans le chat', pt: 'Escrever no chat' },
  'Enviar a todas las plataformas': { en: 'Send to all platforms', fr: 'Envoyer sur toutes les plateformes', pt: 'Enviar para todas as plataformas' },
  'Tú (streamer)': { en: 'You (streamer)', fr: 'Toi (streamer)', pt: 'Você (streamer)' },
  'Fijar este mensaje en Twitch': { en: 'Pin this message on Twitch', fr: 'Épingler ce message sur Twitch', pt: 'Fixar esta mensagem na Twitch' },
  'Aplicando…': { en: 'Applying…', fr: 'Application…', pt: 'Aplicando…' },
  'Aplicar': { en: 'Apply', fr: 'Appliquer', pt: 'Aplicar' },
  'Modificar información del stream': { en: 'Edit stream info', fr: 'Modifier les infos du stream', pt: 'Editar informações da live' },
  'Información del stream': { en: 'Stream info', fr: 'Infos du stream', pt: 'Informações da live' },
  'No autorizado — falta o es inválido el token del panel.': { en: 'Unauthorized — missing or invalid panel token.', fr: 'Non autorisé — jeton du panneau manquant ou invalide.', pt: 'Não autorizado — token do painel ausente ou inválido.' },
  'Token de acceso remoto (ALLOW_LAN_PANEL)': { en: 'Remote access token (ALLOW_LAN_PANEL)', fr: 'Jeton d\'accès distant (ALLOW_LAN_PANEL)', pt: 'Token de acesso remoto (ALLOW_LAN_PANEL)' },
  'Conexión plugin Stream Deck': { en: 'Stream Deck plugin connection', fr: 'Connexion du plugin Stream Deck', pt: 'Conexão do plugin Stream Deck' },
  'Solo necesario si vas a controlar Muxlyve desde un Stream Deck en otra máquina (emisora secundaria). Si el Stream Deck está en este mismo equipo, no hace falta.': { en: 'Only needed if you\'ll control Muxlyve from a Stream Deck on another machine (secondary streaming machine). If the Stream Deck is on this same computer, you don\'t need this.', fr: 'Nécessaire seulement si tu vas contrôler Muxlyve depuis un Stream Deck sur un autre appareil (machine de diffusion secondaire). Si le Stream Deck est sur cet ordinateur, ce n\'est pas nécessaire.', pt: 'Só é necessário se você for controlar o Muxlyve a partir de um Stream Deck em outra máquina (máquina de transmissão secundária). Se o Stream Deck estiver neste mesmo computador, não é preciso.' },
  // Keys de abajo incluyen el HTML embebido a propósito — fragmentarlas en pedazos cortos
  // choca con substrings de otras palabras ya en tMap ("Activar buffer", etc.), mismo bug
  // de sustring que TMAP_KEYS_BY_LENGTH corrige para keys entre sí, pero no protege contra
  // texto sin key propia que comparta una palabra corta.
  'Actívalo en <a href="#" onclick="closeConnInfoAndOpenPrefs(event)">Preferencias → Sistema → "Permitir Stream Deck / chat desde otra máquina"</a> y reinicia Muxlyve para generar el token.': { en: 'Enable it in <a href="#" onclick="closeConnInfoAndOpenPrefs(event)">Preferences → System → "Allow Stream Deck / chat from another machine"</a> and restart Muxlyve to generate the token.', fr: 'Active-le dans <a href="#" onclick="closeConnInfoAndOpenPrefs(event)">Préférences → Système → "Autoriser Stream Deck / chat depuis un autre appareil"</a> et redémarre Muxlyve pour générer le jeton.', pt: 'Ative em <a href="#" onclick="closeConnInfoAndOpenPrefs(event)">Preferências → Sistema → "Permitir Stream Deck / chat de outra máquina"</a> e reinicie o Muxlyve para gerar o token.' },
  'Permitir Stream Deck / chat desde otra máquina': { en: 'Allow Stream Deck / chat from another machine', fr: 'Autoriser Stream Deck / chat depuis un autre appareil', pt: 'Permitir Stream Deck / chat de outra máquina' },
  'Abre el panel a tu red local (LAN). Sin esto, el plugin de Stream Deck y el overlay de chat en OBS solo funcionan en este mismo equipo. Cualquiera en tu red podría controlar tus destinos mientras esté activo.': { en: 'Opens the panel to your local network (LAN). Without this, the Stream Deck plugin and the OBS chat overlay only work on this same computer. Anyone on your network could control your destinations while this is on.', fr: 'Ouvre le panneau à ton réseau local (LAN). Sans cela, le plugin Stream Deck et l\'overlay de chat dans OBS ne fonctionnent que sur cet ordinateur. N\'importe qui sur ton réseau pourrait contrôler tes destinations tant que c\'est activé.', pt: 'Abre o painel para sua rede local (LAN). Sem isso, o plugin do Stream Deck e o overlay de chat no OBS só funcionam neste mesmo computador. Qualquer pessoa na sua rede poderia controlar seus destinos enquanto isso estiver ativado.' },
  'Reinicia Muxlyve para aplicar este cambio — no corta ninguna transmisión en curso hasta que lo hagas.': { en: 'Restart Muxlyve to apply this change — it won\'t interrupt an ongoing stream until you do.', fr: 'Redémarre Muxlyve pour appliquer ce changement — cela n\'interrompt aucun stream en cours tant que tu ne l\'as pas fait.', pt: 'Reinicie o Muxlyve para aplicar essa mudança — isso não interrompe nenhuma transmissão em andamento até você fazer isso.' },
  'Reiniciar ahora': { en: 'Restart now', fr: 'Redémarrer maintenant', pt: 'Reiniciar agora' },
  '¿Quieres mostrar el chat en tu programa de transmisión (OBS, Streamlabs, etc.)? La URL para tu fuente de Navegador está en "Conexión RTMP" → "Conexión del chat".': { en: 'Want to show the chat in your streaming software (OBS, Streamlabs, etc.)? The URL for your Browser source is under "RTMP connection" → "Chat connection".', fr: 'Tu veux afficher le chat dans ton logiciel de streaming (OBS, Streamlabs, etc.) ? L\'URL pour ta source Navigateur se trouve dans "Connexion RTMP" → "Connexion du chat".', pt: 'Quer mostrar o chat no seu software de transmissão (OBS, Streamlabs, etc.)? A URL para sua fonte de Navegador está em "Conexão RTMP" → "Conexão do chat".' },
  '¿Quieres mostrar el chat en tu programa de transmisión (OBS, Streamlabs, etc.)? Abre el panel principal de Muxlyve → "Conexión RTMP" → "Conexión del chat" para copiar la URL.': { en: 'Want to show the chat in your streaming software (OBS, Streamlabs, etc.)? Open the main Muxlyve panel → "RTMP connection" → "Chat connection" to copy the URL.', fr: 'Tu veux afficher le chat dans ton logiciel de streaming (OBS, Streamlabs, etc.) ? Ouvre le panneau principal de Muxlyve → "Connexion RTMP" → "Connexion du chat" pour copier l\'URL.', pt: 'Quer mostrar o chat no seu software de transmissão (OBS, Streamlabs, etc.)? Abra o painel principal do Muxlyve → "Conexão RTMP" → "Conexão do chat" para copiar a URL.' },
  'Usar chat en OBS / Streamlabs': { en: 'Use chat in OBS / Streamlabs', fr: 'Utiliser le chat dans OBS / Streamlabs', pt: 'Usar chat no OBS / Streamlabs' },
  'Ver información de conexión': { en: 'View connection info', fr: 'Voir les infos de connexion', pt: 'Ver informações de conexão' },
  'Conexión servidor de streaming': { en: 'Streaming software connection', fr: 'Connexion du logiciel de streaming', pt: 'Conexão do software de transmissão' },
  'Conexión del chat': { en: 'Chat connection', fr: 'Connexion du chat', pt: 'Conexão do chat' },
  'URL del chat (fuente de Navegador en OBS / Streamlabs)': { en: 'Chat URL (Browser source in OBS / Streamlabs)', fr: 'URL du chat (source Navigateur dans OBS / Streamlabs)', pt: 'URL do chat (fonte de Navegador no OBS / Streamlabs)' },
  'Aplicado ✓': { en: 'Applied ✓', fr: 'Appliqué ✓', pt: 'Aplicado ✓' },
  'Error de conexión.': { en: 'Connection error.', fr: 'Erreur de connexion.', pt: 'Erro de conexão.' },

  // ── Conexión / destinos ──
  'Servidor RTMP (en tu software de streaming)': { en: 'RTMP server (in your streaming software)', fr: 'Serveur RTMP (dans ton logiciel de streaming)', pt: 'Servidor RTMP (no seu software de transmissão)' },
  'Desde fuera de tu red (requiere port forwarding en tu router)': { en: 'From outside your network (requires port forwarding on your router)', fr: 'Depuis l\'extérieur de ton réseau (nécessite une redirection de port sur ton routeur)', pt: 'De fora da sua rede (requer redirecionamento de porta no seu roteador)' },
  'copiar': { en: 'copy', fr: 'copier', pt: 'copiar' },
  'Mostrar/ocultar': { en: 'Show/hide', fr: 'Afficher/masquer', pt: 'Mostrar/ocultar' },
  'Nombre': { en: 'Name', fr: 'Nom', pt: 'Nome' },

  // ── Estado de destinos (píldoras) ──
  '⚠ rezagado': { en: '⚠ lagging', fr: '⚠ en retard', pt: '⚠ atrasado' },
  '● reenviando': { en: '● relaying', fr: '● relais en cours', pt: '● retransmitindo' },
  '⟳ conectando…': { en: '⟳ connecting…', fr: '⟳ connexion…', pt: '⟳ conectando…' },
  '⟳ reconectando… intento ': { en: '⟳ reconnecting… attempt ', fr: '⟳ reconnexion… tentative ', pt: '⟳ reconectando… tentativa ' },
  'activo': { en: 'active', fr: 'actif', pt: 'ativo' },
  'apagado': { en: 'off', fr: 'désactivé', pt: 'desativado' },
  'comprobando…': { en: 'checking…', fr: 'vérification…', pt: 'verificando…' },

  // ── Añadido: funciones de esta sesión que nunca se agregaron al tMap (grabación
  // completa, resumen, programar inicio, comprobación previa, bitrate cap, licencia) ──
  'Bitrate máximo (kbps) — opcional': { en: 'Max bitrate (kbps) — optional', fr: 'Bitrate maximum (kbps) — optionnel', pt: 'Bitrate máximo (kbps) — opcional' },
  'Carpeta de grabaciones completas': { en: 'Full recordings folder', fr: 'Dossier des enregistrements complets', pt: 'Pasta das gravações completas' },
  'Grabaciones recientes': { en: 'Recent recordings', fr: 'Enregistrements récents', pt: 'Gravações recentes' },
  'Grabación completa inactiva.': { en: 'Full recording inactive.', fr: 'Enregistrement complet inactif.', pt: 'Gravação completa inativa.' },
  'Grabación completa': { en: 'Full recording', fr: 'Enregistrement complet', pt: 'Gravação completa' },
  'Conecta tu software de streaming para grabar.': { en: 'Connect your streaming software to record.', fr: 'Connecte ton logiciel de streaming pour enregistrer.', pt: 'Conecte seu software de transmissão para gravar.' },
  'Conecta tu software de streaming para usar el buffer.': { en: 'Connect your streaming software to use the buffer.', fr: 'Connecte ton logiciel de streaming pour utiliser le buffer.', pt: 'Conecte seu software de transmissão para usar o buffer.' },
  'Listo — arranca solo apenas conectes tu software de streaming.': { en: 'Ready — will start as soon as you connect your streaming software.', fr: 'Prêt — démarrera dès que tu connectes ton logiciel de streaming.', pt: 'Pronto — vai começar assim que você conectar seu software de transmissão.' },
  'Listo — arranca sola apenas conectes tu software de streaming.': { en: 'Ready — will start as soon as you connect your streaming software.', fr: 'Prête — démarrera dès que tu connectes ton logiciel de streaming.', pt: 'Pronta — vai começar assim que você conectar seu software de transmissão.' },
  '● Grabando — ': { en: '● Recording — ', fr: '● Enregistrement — ', pt: '● Gravando — ' },
  'Guardar clip': { en: 'Save clip', fr: 'Enregistrer le clip', pt: 'Salvar clipe' },
  'Guardar filtro': { en: 'Save filter', fr: 'Enregistrer le filtre', pt: 'Salvar filtro' },
  'Novedades de esta versión': { en: 'What\'s new in this version', fr: 'Nouveautés de cette version', pt: 'Novidades desta versão' },
  'Programar inicio': { en: 'Schedule start', fr: 'Programmer le démarrage', pt: 'Programar início' },
  'Programar': { en: 'Schedule', fr: 'Programmer', pt: 'Programar' },
  'Resumen del stream': { en: 'Stream summary', fr: 'Résumé du stream', pt: 'Resumo da live' },
  'Comprobación previa': { en: 'Preflight check', fr: 'Vérification préalable', pt: 'Verificação prévia' },
  'Comprobar antes de salir en vivo': { en: 'Check before going live', fr: 'Vérifier avant de passer en direct', pt: 'Verificar antes de ficar ao vivo' },
  'Duración': { en: 'Duration', fr: 'Durée', pt: 'Duração' },
  'Mensajes de chat': { en: 'Chat messages', fr: 'Messages du chat', pt: 'Mensagens do chat' },
  'Bitrate prom. ': { en: 'Avg. bitrate ', fr: 'Bitrate moy. ', pt: 'Bitrate méd. ' },
  'Pico ': { en: 'Peak ', fr: 'Pic ', pt: 'Pico ' },
  'Vitalicio': { en: 'Lifetime', fr: 'À vie', pt: 'Vitalício' },
  'Cancelada': { en: 'Cancelled', fr: 'Annulée', pt: 'Cancelada' },
  'Activa': { en: 'Active', fr: 'Active', pt: 'Ativa' },
  // fr sin apóstrofes a propósito — estas dos keys se sirven dentro de strings JS
  // entre comillas simples en panel.js (toast(...)/textContent = '...'); un apóstrofe
  // en el valor reemplazado rompe esa comilla en el script servido (mismo bug que
  // fr: 'à l\'instant' en fmtClipAge — ver comentario ahí).
  'Conecta Twitch o Kick primero.': { en: 'Connect Twitch or Kick first.', fr: 'Connecte Twitch ou Kick en premier.', pt: 'Conecte a Twitch ou a Kick primeiro.' },
  '✓ Clip guardado': { en: '✓ Clip saved', fr: '✓ Clip enregistré', pt: '✓ Clipe salvo' },
  '✓ Reporte enviado — gracias': { en: '✓ Report sent — thank you', fr: '✓ Rapport envoyé — merci', pt: '✓ Relatório enviado — obrigado' },
  'No se pudo enviar el reporte': { en: 'Could not send the report', fr: 'Envoi du rapport impossible.', pt: 'Não foi possível enviar o relatório' },

  // Preferencias → Webhooks (Discord/Telegram) + modal "Mensaje de aviso" — nunca se
  // agregaron a tMap desde que se creó la función, por eso quedaban en español aunque el
  // resto del panel ya estuviera traducido. Varias de estas keys también viven dentro de
  // strings JS de comillas simples en panel-client.js (toast(...), textContent = '...',
  // innerHTML con markup embebido) — mismo motivo que el comentario de arriba sobre fr sin
  // apóstrofes: un apóstrofe en el valor reemplazado rompe esa comilla en el script servido.
  'Comando !clip en el chat': { en: 'Chat !clip command', fr: 'Commande !clip du chat', pt: 'Comando !clip no chat' },
  'Los mods y tú pueden escribir !clip para guardar un clip del buffer, sin salir del juego.': { en: 'Mods and you can type !clip to save a clip from the buffer, without leaving the game.', fr: 'Les modérateurs et toi peuvent écrire !clip pour enregistrer un clip du buffer, sans quitter le jeu.', pt: 'Mods e você podem escrever !clip para salvar um clipe do buffer, sem sair do jogo.' },
  'Webhooks de Discord actualizados': { en: 'Discord webhooks updated', fr: 'Webhooks Discord mis à jour', pt: 'Webhooks do Discord atualizados' },
  'Webhooks de Discord': { en: 'Discord webhooks', fr: 'Webhooks Discord', pt: 'Webhooks do Discord' },
  'Ajustes del canal → Integraciones → Webhooks. Avisa apenas empieza la transmisión — el mensaje se edita aparte, desde el botón de aviso en la pantalla principal.': { en: 'Channel Settings → Integrations → Webhooks. Notifies as soon as the stream starts — the message is edited separately, from the notify button on the main screen.', fr: 'Paramètres du salon → Integrations → Webhooks. Previent des que le stream commence — le message se modifie a part, depuis le bouton avis de l ecran principal.', pt: 'Configurações do canal → Integrações → Webhooks. Avisa assim que a transmissão começa — a mensagem é editada à parte, pelo botão de aviso na tela principal.' },
  '+ Añadir webhook': { en: '+ Add webhook', fr: '+ Ajouter un webhook', pt: '+ Adicionar webhook' },
  '(hasta 3)': { en: '(up to 3)', fr: '(jusqu a 3)', pt: '(até 3)' },
  'Bots de Telegram actualizados': { en: 'Telegram bots updated', fr: 'Bots Telegram mis à jour', pt: 'Bots do Telegram atualizados' },
  'Bots de Telegram': { en: 'Telegram bots', fr: 'Bots Telegram', pt: 'Bots do Telegram' },
  'Crea un bot con @BotFather en Telegram, copia el token, y el chat ID del canal o grupo donde quieres enviar el aviso.': { en: 'Create a bot with @BotFather on Telegram, copy the token, and the chat ID of the channel or group where you want to send the notice.', fr: 'Cree un bot avec @BotFather sur Telegram, copie le token, et le chat ID du salon ou groupe ou tu veux envoyer avis.', pt: 'Crie um bot com @BotFather no Telegram, copie o token, e o chat ID do canal ou grupo para onde quer enviar o aviso.' },
  '+ Añadir bot': { en: '+ Add bot', fr: '+ Ajouter un bot', pt: '+ Adicionar bot' },
  'Token del bot (@BotFather)': { en: 'Bot token (@BotFather)', fr: 'Token du bot (@BotFather)', pt: 'Token do bot (@BotFather)' },
  'Probar': { en: 'Test', fr: 'Tester', pt: 'Testar' },
  'Aviso de prueba enviado a Discord': { en: 'Test notice sent to Discord', fr: 'Avis de test envoye a Discord', pt: 'Aviso de teste enviado ao Discord' },
  'Aviso de prueba enviado a Telegram': { en: 'Test notice sent to Telegram', fr: 'Avis de test envoye a Telegram', pt: 'Aviso de teste enviado ao Telegram' },
  'No se pudo enviar': { en: 'Could not send', fr: 'Envoi impossible', pt: 'Não foi possível enviar' },
  'No hay ningún webhook o bot configurado todavía': { en: 'No webhook or bot configured yet', fr: 'Aucun webhook ou bot configure pour le moment', pt: 'Nenhum webhook ou bot configurado ainda' },
  'Aviso de prueba enviado a los ': { en: 'Test notice sent to ', fr: 'Avis de test envoye aux ', pt: 'Aviso de teste enviado aos ' },
  ' canales configurados': { en: ' configured channels', fr: ' canaux configures', pt: ' canais configurados' },
  ' enviados — ': { en: ' sent — ', fr: ' envoyes — ', pt: ' enviados — ' },
  'revisa Webhooks en Preferencias': { en: 'check Webhooks in Preferences', fr: 'verifie Webhooks dans Preferences', pt: 'confira Webhooks em Preferências' },
  'Mensaje de aviso guardado': { en: 'Notification message saved', fr: 'Message avis enregistre', pt: 'Mensagem de aviso salva' },
  'Mensaje de aviso': { en: 'Notification message', fr: 'Message avis', pt: 'Mensagem de aviso' },
  'Se manda a los webhooks de Discord y bots de Telegram configurados (Preferencias → Webhooks) apenas empieza la transmisión. Discord admite su formato (**negrita**, *itálica*, enlaces) — Telegram lo muestra como texto plano.': { en: 'Sent to the configured Discord webhooks and Telegram bots (Preferences → Webhooks) as soon as the stream starts. Discord supports its formatting (**bold**, *italics*, links) — Telegram shows it as plain text.', fr: 'Envoye aux webhooks Discord et bots Telegram configures (Preferences → Webhooks) des que le stream commence. Discord accepte son formatage (**gras**, *italique*, liens) — Telegram affiche du texte brut.', pt: 'Enviado aos webhooks do Discord e bots do Telegram configurados (Preferências → Webhooks) assim que a transmissão começa. Discord aceita sua formatação (**negrito**, *itálico*, links) — Telegram mostra como texto simples.' },
  // Webhook de "transmisión terminada" — mismo modal que el de inicio, pestañas nuevas.
  ' (incluye título/categoría)': { en: ' (includes title/category)', fr: ' (inclut titre/categorie)', pt: ' (inclui título/categoria)' },
  // Fase 4 del lote 2 (docs/PLAN_FEATURES_LOTE2.md) — vigía de audio caído.
  'Avisar si se corta el audio': { en: 'Alert if audio drops', fr: 'Alerter si le son coupe', pt: 'Avisar se o áudio cair' },
  'Si no se detecta audio real por 20 segundos seguidos mientras estás en vivo (micrófono desconectado, app de captura caída), muestra una notificación.': { en: 'If no real audio is detected for 20 seconds straight while you are live (mic unplugged, capture app crashed), shows a notification.', fr: "Si aucun son reel n'est detecte pendant 20 secondes d'affilee alors que tu es en direct (micro debranche, app de capture plantee), affiche une notification.", pt: 'Se nenhum áudio real for detectado por 20 segundos seguidos enquanto você está ao vivo (microfone desconectado, app de captura travou), mostra uma notificação.' },
  'No se detecta audio en la señal hace 20 segundos — revisa tu micrófono o la app de captura.': { en: 'No audio detected in the signal for 20 seconds — check your microphone or capture app.', fr: 'Aucun son detecte dans le signal depuis 20 secondes — verifie ton micro ou ton app de capture.', pt: 'Nenhum áudio detectado no sinal há 20 segundos — confira seu microfone ou o app de captura.' },
  'Al iniciar': { en: 'On start', fr: 'Au demarrage', pt: 'Ao iniciar' },
  'Al finalizar': { en: 'On end', fr: 'A la fin', pt: 'Ao finalizar' },
  'Se manda a los mismos canales apenas termina la transmisión. Mismo formato que el de inicio (Discord admite **negrita**/*itálica*/enlaces, Telegram lo muestra como texto plano).': { en: 'Sent to the same channels as soon as the stream ends. Same format as the start message (Discord supports **bold**/*italics*/links, Telegram shows it as plain text).', fr: 'Envoye aux memes canaux des que le stream se termine. Meme format que le message de debut (Discord accepte **gras**/*italique*/liens, Telegram affiche du texte brut).', pt: 'Enviado aos mesmos canais assim que a transmissão termina. Mesmo formato da mensagem de início (Discord aceita **negrito**/*itálico*/links, Telegram mostra como texto simples).' },

  // Perfiles (presets de destinos) — mismo motivo, la función se agregó sin tocar tMap.
  'Perfiles': { en: 'Profiles', fr: 'Profils', pt: 'Perfis' },
  'Guardar como perfil': { en: 'Save as profile', fr: 'Enregistrer comme profil', pt: 'Salvar como perfil' },
  'Guardar actual': { en: 'Save current', fr: 'Enregistrer actuel', pt: 'Salvar atual' },
  'Sin perfiles guardados — activa los destinos que quieras y toca "Guardar actual".': { en: 'No saved profiles — turn on the destinations you want and tap "Save current".', fr: 'Aucun profil enregistre — active les destinations voulues et touche "Enregistrer actuel".', pt: 'Nenhum perfil salvo — ative os destinos que quiser e toque em "Salvar atual".' },
  'Activo ahora': { en: 'Active now', fr: 'Actif maintenant', pt: 'Ativo agora' },
  'Aplicar este perfil': { en: 'Apply this profile', fr: 'Appliquer ce profil', pt: 'Aplicar este perfil' },
  'Borrar perfil': { en: 'Delete profile', fr: 'Supprimer le profil', pt: 'Excluir perfil' },
  'Guardar perfil actual': { en: 'Save current profile', fr: 'Enregistrer le profil actuel', pt: 'Salvar perfil atual' },
  'Ej. Solo Twitch': { en: 'E.g. Twitch only', fr: 'Ex. Twitch seulement', pt: 'Ex. Apenas Twitch' },
  'Perfil "': { en: 'Profile "', fr: 'Profil "', pt: 'Perfil "' },
  '" aplicado': { en: '" applied', fr: '" applique', pt: '" aplicado' },
  '" guardado': { en: '" saved', fr: '" enregistre', pt: '" salvo' },
  '¿Borrar el perfil "': { en: 'Delete the profile "', fr: 'Supprimer le profil "', pt: 'Excluir o perfil "' },

  // Feedback ("Enviar una idea") — mismo motivo.
  'Enviar una idea': { en: 'Send an idea', fr: 'Envoyer une idee', pt: 'Enviar uma ideia' },
  '¿Qué te gustaría ver en Muxlyve?': { en: 'What would you like to see in Muxlyve?', fr: "Qu'aimerais-tu voir dans Muxlyve ?", pt: 'O que você gostaria de ver no Muxlyve?' },
  'Se manda con tu versión de la app — no adjunta logs ni datos de tu equipo.': { en: 'Sent with your app version — no logs or data from your computer are attached.', fr: "Envoye avec ta version de l'app — sans logs ni donnees de ton ordinateur.", pt: 'Enviado com sua versão do app — sem anexar logs nem dados do seu computador.' },
  'Una función, una mejora, lo que sea…': { en: 'A feature, an improvement, anything…', fr: 'Une fonction, une amelioration, ce que tu veux…', pt: 'Uma função, uma melhoria, qualquer coisa…' },
  'Escribe algo primero': { en: 'Write something first', fr: 'Ecris quelque chose avant', pt: 'Escreva algo primeiro' },
  'Enviando…': { en: 'Sending…', fr: 'Envoi en cours…', pt: 'Enviando…' },
  '✓ Idea enviada — gracias': { en: '✓ Idea sent — thank you', fr: '✓ Idee envoyee — merci', pt: '✓ Ideia enviada — obrigado' },
  'Enviar idea': { en: 'Send idea', fr: 'Envoyer idee', pt: 'Enviar ideia' },

  // Encontrados de paso en el mismo barrido (mismo bug: función nueva, tMap sin tocar).
  'Abrir carpeta de grabaciones': { en: 'Open recordings folder', fr: 'Ouvrir le dossier des enregistrements', pt: 'Abrir pasta de gravações' },
  'Actualización disponible': { en: 'Update available', fr: 'Mise a jour disponible', pt: 'Atualização disponível' },
  'Actualización': { en: 'Update', fr: 'Mise a jour', pt: 'Atualização' },
  'Todos los derechos reservados.': { en: 'All rights reserved.', fr: 'Tous droits reserves.', pt: 'Todos os direitos reservados.' },
  'Filtro de palabras — oculta mensajes que las contengan (Twitch y Kick, corre en tu navegador, no depende de su API)': { en: 'Word filter — hides messages that contain them (Twitch and Kick, runs in your browser, does not depend on their API)', fr: 'Filtre de mots — masque les messages qui les contiennent (Twitch et Kick, fonctionne dans ton navigateur, independant de leur API)', pt: 'Filtro de palavras — oculta mensagens que as contenham (Twitch e Kick, roda no seu navegador, não depende da API deles)' },
  'Programación guardada': { en: 'Schedule saved', fr: 'Programmation enregistree', pt: 'Agendamento salvo' },
  'Quedaron como .ts por un cierre inesperado — conviértelas a .mp4 para poder reproducirlas.': { en: 'They were left as .ts by an unexpected shutdown — convert them to .mp4 to play them.', fr: 'Restes en .ts suite a un arret inattendu — convertis-les en .mp4 pour pouvoir les lire.', pt: 'Ficaram como .ts por um fechamento inesperado — converta-os para .mp4 para poder reproduzi-los.' },
  'Sin cambios — revisa que las horas marcadas sean futuras': { en: 'No changes — check that the marked times are in the future', fr: 'Aucun changement — verifie que les heures marquees sont futures', pt: 'Sem alterações — confira se os horários marcados são futuros' },

  // Fase 5 del lote 2 (docs/PLAN_FEATURES_LOTE2.md) — timeout/ban (Twitch).
  'Moderar (Twitch)': { en: 'Moderate (Twitch)', fr: 'Moderer (Twitch)', pt: 'Moderar (Twitch)' },
  'Timeout 1 min': { en: 'Timeout 1 min', fr: 'Timeout 1 min', pt: 'Timeout 1 min' },
  'Timeout 10 min': { en: 'Timeout 10 min', fr: 'Timeout 10 min', pt: 'Timeout 10 min' },
  'Timeout 1 hora': { en: 'Timeout 1 hour', fr: 'Timeout 1 heure', pt: 'Timeout 1 hora' },
  'Ban permanente': { en: 'Permanent ban', fr: 'Ban permanent', pt: 'Banimento permanente' },
  'Timeout aplicado': { en: 'Timeout applied', fr: 'Timeout applique', pt: 'Timeout aplicado' },
  'Usuario baneado': { en: 'User banned', fr: 'Utilisateur banni', pt: 'Usuário banido' },
  'No se pudo moderar': { en: 'Could not moderate', fr: 'Moderation impossible', pt: 'Não foi possível moderar' },

  // Fase 6 del lote 2 (docs/PLAN_FEATURES_LOTE2.md) — historial de sesiones.
  'Historial': { en: 'History', fr: 'Historique', pt: 'Histórico' },
  'Fecha': { en: 'Date', fr: 'Date', pt: 'Data' },
  'Plataformas': { en: 'Platforms', fr: 'Plateformes', pt: 'Plataformas' },
  'Pico de espectadores': { en: 'Peak viewers', fr: 'Pic de spectateurs', pt: 'Pico de espectadores' },
  'No se pudo cargar el historial.': { en: 'Could not load the history.', fr: 'Impossible de charger historique.', pt: 'Não foi possível carregar o histórico.' },
  'Todavía no hay sesiones registradas — se guardan solas cada vez que sales en vivo de verdad (al menos una plataforma conectada).': { en: 'No sessions recorded yet — they save automatically every time you actually go live (at least one platform connected).', fr: 'Aucune session enregistree pour le moment — elles se sauvegardent automatiquement chaque fois que tu es vraiment en direct (au moins une plateforme connectee).', pt: 'Ainda não há sessões registradas — elas são salvas automaticamente sempre que você fica ao vivo de verdade (pelo menos uma plataforma conectada).' },

  // Fase 1 del lote 2 (docs/PLAN_FEATURES_LOTE2.md) — exportar/importar configuración.
  // Las entradas que aparecen dentro de panel-client.js (toasts, confirm) NO llevan
  // apóstrofo en ningún idioma — translateHtml() las pega tal cual sobre el JS servido, y
  // un apóstrofo ahí rompería el string de una comilla simple. Las que solo viven en el
  // HTML de panel.js (botones/descripción) no tienen esa restricción, pero se dejan igual
  // de limpias por consistencia.
  'Exportar/importar configuración': { en: 'Export/import configuration', fr: 'Exporter/importer la configuration', pt: 'Exportar/importar configuração' },
  'Destinos y ajustes en un solo archivo .mux cifrado — para backup o migrar de máquina. Te pide una contraseña al exportar; la vas a necesitar de nuevo para importarlo.': { en: 'Destinations and settings in a single encrypted .mux file — for backup or migrating machines. Asks for a password when exporting; you will need it again to import.', fr: 'Destinations et reglages dans un seul fichier .mux chiffre — pour sauvegarde ou migration de machine. Demande un mot de passe a l’export ; il faudra le meme pour importer.', pt: 'Destinos e configurações em um único arquivo .mux criptografado — para backup ou migração de máquina. Pede uma senha ao exportar; você vai precisar dela de novo para importar.' },
  'Exportar': { en: 'Export', fr: 'Exporter', pt: 'Exportar' },
  'Importar': { en: 'Import', fr: 'Importer', pt: 'Importar' },
  'Configuración exportada': { en: 'Configuration exported', fr: 'Configuration exportee', pt: 'Configuração exportada' },
  'Configuración importada': { en: 'Configuration imported', fr: 'Configuration importee', pt: 'Configuração importada' },
  'El archivo no es un JSON válido.': { en: 'The file is not valid JSON.', fr: 'Fichier JSON invalide.', pt: 'O arquivo não é um JSON válido.' },
  'El archivo no tiene el formato esperado (¿es un export de Muxlyve?).': { en: 'The file does not have the expected format (is it a Muxlyve export?).', fr: 'Format de fichier inattendu (export Muxlyve ?).', pt: 'O arquivo não tem o formato esperado (é uma exportação do Muxlyve?).' },
  'Este archivo fue exportado desde otra cuenta (': { en: 'This file was exported from another account (', fr: 'Ce fichier a ete exporte depuis un autre compte (', pt: 'Este arquivo foi exportado de outra conta (' },
  '), no la que está activa en este equipo (': { en: '), not the one active on this machine (', fr: '), et non celle active sur cette machine (', pt: '), não a que está ativa neste computador (' },
  '). ¿Importar igual?': { en: '). Import anyway?', fr: '). Importer quand meme ?', pt: '). Importar mesmo assim?' },
  'Importar de todas formas': { en: 'Import anyway', fr: 'Importer quand meme', pt: 'Importar mesmo assim' },

  // Toggle habilitar/deshabilitar webhook (Discord/Telegram) sin borrarlo — vive dentro
  // de panel-client.js como atributo title="" de un string JS de comilla simple, mismo
  // criterio de "sin apóstrofo" que el resto de esta sección.
  'Habilitar/deshabilitar sin borrar': { en: 'Enable/disable without deleting', fr: 'Activer/desactiver sans supprimer', pt: 'Ativar/desativar sem excluir' },

  // Traducción de chat — texto vive en panel.js (HTML backtick), apóstrofos seguros acá.
  'Traducir mensajes del chat': { en: 'Translate chat messages', fr: 'Traduire les messages du chat', pt: 'Traduzir mensagens do chat' },
  'Muestra una traducción debajo de los mensajes que no estén en el idioma de la app. Usa un servicio externo no oficial — puede fallar o dejar de funcionar sin aviso, el chat sigue andando igual si eso pasa.': { en: 'Shows a translation under messages that aren\'t in the app\'s language. Uses an unofficial external service — it can fail or stop working without notice, the chat keeps working the same either way.', fr: 'Affiche une traduction sous les messages qui ne sont pas dans la langue de l\'appli. Utilise un service externe non officiel — il peut échouer ou s\'arrêter sans préavis, le chat continue de fonctionner pareil.', pt: 'Mostra uma tradução abaixo das mensagens que não estejam no idioma do app. Usa um serviço externo não oficial — pode falhar ou parar de funcionar sem aviso, o chat continua funcionando do mesmo jeito.' },

  // Cifrado del export/import (.mux) — estas SÍ viven dentro de panel-client.js (JS de
  // comilla simple), sin apóstrofo en ningún idioma.
  'Contraseña para el archivo': { en: 'Password for the file', fr: 'Mot de passe pour le fichier', pt: 'Senha para o arquivo' },
  'La vas a necesitar para importarlo — no se puede recuperar si la olvidas': { en: 'You will need it to import it back — it cannot be recovered if you forget it', fr: 'Tu en auras besoin pour le reimporter — impossible a recuperer si tu l oublies', pt: 'Você vai precisar dela para importar de novo — não é possível recuperar se você esquecer' },
  'Contraseña del archivo': { en: 'File password', fr: 'Mot de passe du fichier', pt: 'Senha do arquivo' },
  'La misma que usaste al exportarlo': { en: 'The same one you used when exporting it', fr: 'Le meme que tu as utilise a l export', pt: 'A mesma que você usou ao exportar' },
  'Configuración exportada y cifrada': { en: 'Configuration exported and encrypted', fr: 'Configuration exportee et chiffree', pt: 'Configuração exportada e criptografada' },
  'El archivo no es válido.': { en: 'The file is not valid.', fr: 'Fichier invalide.', pt: 'O arquivo não é válido.' },
  'Contraseña incorrecta o archivo dañado.': { en: 'Wrong password or corrupted file.', fr: 'Mot de passe incorrect ou fichier corrompu.', pt: 'Senha incorreta ou arquivo corrompido.' },
  'Confirma la contraseña': { en: 'Confirm the password', fr: 'Confirme le mot de passe', pt: 'Confirme a senha' },
  'Escríbela de nuevo, igual': { en: 'Type it again, the same way', fr: 'Retape le, a l identique', pt: 'Digite de novo, igual' },
  'Las dos contraseñas no coinciden — intenta de nuevo.': { en: 'The two passwords do not match — try again.', fr: 'Les deux mots de passe ne correspondent pas — reessaie.', pt: 'As duas senhas não coincidem — tente de novo.' },
};
