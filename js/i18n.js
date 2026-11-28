// Translations (es / en / ru) and the small runtime that applies them to the page.
// Spanish is the default and is also the static text in index.html (no-JS fallback).
// Values may contain the inline tags <strong> and <em> (our own strings, never user input) and {placeholders}.
// EN and RU were written by an AI and should be reviewed by a native speaker.

export const LANGS = ["es", "en", "ru"];
export const DEFAULT_LANG = "es";
export const STORAGE_KEY = "tsc-lang";
export const LOCALES = { es: "es-ES", en: "en-US", ru: "ru-RU" };

const es = {
  "meta.title": "Tarkov Squad Companion — Descarga y tutorial",
  "meta.description": "Descarga Tarkov Squad Companion para Windows y aprende a usarlo: minimapa del squad, misiones y objetos compartidos.",
  "skip": "Saltar al contenido",
  "nav.label": "Secciones",
  "nav.download": "Descargar",
  "nav.tutorial": "Tutorial",
  "nav.versions": "Versiones",
  "lang.group": "Idioma",

  "hero.title": "Conoce dónde está tu squad en cada momento",
  "hero.lead": "Un minimapa sobre el juego con la última posición conocida de cada compañero, tomada de su última captura de pantalla. <strong>No es seguimiento en vivo.</strong> Incluye además las misiones y objetos que necesita el squad. Para Windows 10 y 11.",

  "latest.loading": "Buscando la última versión…",
  "latest.label": "Última versión",
  "latest.download": "Descargar v{version} para Windows",
  "latest.noInstaller": "Esta versión no tiene instalador adjunto todavía.",
  "latest.allDownloads": "Ver todas las descargas en GitHub",
  "latest.empty.title": "Aún no hay ninguna versión publicada.",
  "latest.empty.hint": "Vuelve pronto: en cuanto se publique la primera aparecerá aquí.",
  "latest.ratelimit.title": "GitHub limita las consultas desde tu conexión.",
  "latest.ratelimit.hint": "Espera unos minutos y recarga, o descarga directamente desde GitHub.",
  "latest.error.title": "No se pudo consultar la última versión.",
  "latest.error.hint": "Comprueba tu conexión y recarga, o descarga directamente desde GitHub.",

  "warn.title": "Windows mostrará un aviso (SmartScreen)",
  "warn.body": "El programa no está firmado con un certificado de pago. Si aparece <strong>“Windows protegió tu equipo”</strong>: pulsa <strong>Más información → Ejecutar de todas formas</strong>.",
  "risk.title": "Riesgo con BattlEye",
  "risk.body": "La app solo lee archivos que escribe el juego y no toca su memoria, pero BattlEye no publica qué permite. No se puede garantizar que un overlay no le moleste: <strong>el riesgo es de cada jugador</strong>.",

  "quick.label": "Instalación en tres pasos",
  "quick.1": "Descarga y ejecuta el instalador (<em>Más información → Ejecutar de todas formas</em>).",
  "quick.2": "Abre la app: aparece la pestaña <strong>Squad</strong> arriba a la derecha. Crea tu cuenta y únete con el código de invitación.",
  "quick.3": "Juega en modo <strong>ventana sin bordes</strong> y abre la app <strong>antes</strong> de entrar en la raid.",

  "tutorial.eyebrow": "Tutorial de uso",
  "tutorial.title": "De la instalación a la raid en siete pasos",
  "tutorial.lead": "Lee el paso que necesites o sigue la línea de arriba abajo.",
  "tutorial.counter": "Paso {n} de 7",
  "mock.caption": "Interfaz de la app, en español",

  "s1.title": "Instalar",
  "s1.body": "Necesitas Windows 10/11 y el juego en <strong>modo ventana sin bordes</strong> (el overlay no se dibuja sobre pantalla completa exclusiva). Ejecuta el instalador; si Windows muestra <em>“Windows protegió tu equipo”</em>, pulsa <strong>Más información</strong> y luego <strong>Ejecutar de todas formas</strong>.",
  "s2.title": "Crear cuenta y unirse al squad",
  "s2.body": "Solo la primera vez. Pulsa la pestaña <strong>Squad</strong> y <strong>Abrir panel</strong> (o clic en el icono de la bandeja, junto al reloj). En <strong>Cuenta</strong> escribe correo y contraseña (mínimo 8 caracteres) y <strong>Crear cuenta</strong>. En <strong>Squad</strong> pon tu nombre de usuario, pega el <strong>código de invitación</strong> y pulsa <strong>Unirse</strong>.",
  "s3.title": "Jugar",
  "s3.li1": "Abre la pestaña <strong>Squad</strong> <strong>antes</strong> de entrar en la raid.",
  "s3.li2": "Pulsa la tecla de captura del juego (PrintScreen por defecto) de vez en cuando: así compartes tu posición con el squad.",
  "s3.li3": "El minimapa <strong>no recibe clics</strong>, no estorba al juego. Cada marcador dice <em>“hace N s”</em>.",
  "s3.li4": "No es un radar en vivo: una posición vieja puede no valer. Si pasan minutos sin capturas, la app avisa.",
  "s4.title": "El panel del squad",
  "s4.dt1": "Miembros",
  "s4.dd1": "Quién está en tu squad y qué hace (en raid y en qué mapa, en el menú o inactivo).",
  "s4.dt2": "Mis misiones y objetos",
  "s4.dd2": "Añade las misiones que quieres hacer y verás sus objetos (cantidad y si deben ser <em>en raid</em>). La app puede <strong>añadir y quitar misiones sola leyendo los logs</strong> del juego, con un interruptor para apagarlo; el botón <strong>Importar desde logs</strong> trae las misiones activas del historial. En cada objeto escribe <strong>“tengo N de M”</strong>. <em>Privacidad: solo se leen los mensajes de misión de los comerciantes; ningún chat.</em>",
  "s4.dt3": "Necesidades del squad",
  "s4.dd3": "La suma de lo que necesita todo el grupo. Filtra por mapa y mira <strong>“faltan R de M”</strong>.",
  "s5.title": "Actualizaciones automáticas",
  "s5.body": "La app busca versiones nuevas al abrir y cada 10 minutos. Si hay una y <strong>no estás en raid</strong>, muestra una cuenta atrás de 10 segundos (puedes <strong>cancelarla</strong>), se instala y se reinicia sola. <strong>Nunca se instala durante una raid.</strong> Puedes apagarlo en <em>Actualizaciones</em>.",
  "s6.title": "Si algo falla",
  "s6.body": "Abre el panel y mira <strong>Diagnóstico</strong>: dice, sin mostrar nada privado, si encuentra la carpeta de <strong>logs</strong> y la de <strong>capturas</strong>, qué log lee y cuál fue el último evento. Con ✖ en una carpeta, corrige la ruta en <strong>Capturas y logs</strong> (Ajustes).",
  "s7.title": "Seguridad y juego limpio",
  "s7.li1": "La app <strong>solo lee</strong> archivos que escribe el propio juego (capturas y logs). No lee su memoria, no inyecta nada y no envía teclas ni clics.",
  "s7.li2": "BattlEye no publica qué permite: <strong>el riesgo es de cada jugador</strong>.",
  "s7.li3": "No es un radar en vivo, es una ayuda: solo se comparte tu posición cuando haces una captura dentro de una raid.",

  "versions.eyebrow": "Historial",
  "versions.title": "Versiones anteriores",
  "versions.loading": "Cargando versiones…",
  "versions.empty": "Todavía no hay versiones publicadas.",
  "versions.ratelimit": "No se puede cargar el historial ahora mismo (límite de GitHub).",
  "versions.error": "No se pudo cargar el historial.",
  "versions.viewOnGithub": "Ver en GitHub",
  "versions.latestTag": "(última)",
  "versions.noNotes": "Sin notas.",
  "versions.download": "Descargar v{version}",

  "footer": "Proyecto de aficionados, no afiliado a Battlestate Games. Los datos de misiones vienen de tarkov.dev. Esta página no usa cookies ni analíticas.",
};

const en = {
  "meta.title": "Tarkov Squad Companion — Download and tutorial",
  "meta.description": "Download Tarkov Squad Companion for Windows and learn how to use it: squad minimap, shared quests and items.",
  "skip": "Skip to content",
  "nav.label": "Sections",
  "nav.download": "Download",
  "nav.tutorial": "Tutorial",
  "nav.versions": "Versions",
  "lang.group": "Language",

  "hero.title": "Know where your squad is, at every moment",
  "hero.lead": "A minimap over the game showing each teammate's last known position, taken from their latest screenshot. <strong>It is not live tracking.</strong> It also covers the quests and items your squad needs. For Windows 10 and 11.",

  "latest.loading": "Looking for the latest version…",
  "latest.label": "Latest version",
  "latest.download": "Download v{version} for Windows",
  "latest.noInstaller": "This version has no installer attached yet.",
  "latest.allDownloads": "See all downloads on GitHub",
  "latest.empty.title": "No version has been published yet.",
  "latest.empty.hint": "Check back soon: the first one will appear here as soon as it is published.",
  "latest.ratelimit.title": "GitHub is limiting requests from your connection.",
  "latest.ratelimit.hint": "Wait a few minutes and reload, or download straight from GitHub.",
  "latest.error.title": "Could not check the latest version.",
  "latest.error.hint": "Check your connection and reload, or download straight from GitHub.",

  "warn.title": "Windows will show a warning (SmartScreen)",
  "warn.body": "The program is not signed with a paid certificate. If you see <strong>“Windows protected your PC”</strong>: click <strong>More info → Run anyway</strong>.",
  "risk.title": "BattlEye risk",
  "risk.body": "The app only reads files the game writes and never touches its memory, but BattlEye does not publish what it allows. There is no guarantee an overlay will not bother it: <strong>the risk is on each player</strong>.",

  "quick.label": "Installation in three steps",
  "quick.1": "Download and run the installer (<em>More info → Run anyway</em>).",
  "quick.2": "Open the app: the <strong>Squad</strong> tab appears at the top right. Create your account and join with the invite code.",
  "quick.3": "Play in <strong>borderless windowed</strong> mode and open the app <strong>before</strong> entering the raid.",

  "tutorial.eyebrow": "How to use it",
  "tutorial.title": "From installation to the raid in seven steps",
  "tutorial.lead": "Read the step you need, or follow the line from top to bottom.",
  "tutorial.counter": "Step {n} of 7",
  "mock.caption": "App interface, in Spanish",

  "s1.title": "Install",
  "s1.body": "You need Windows 10/11 and the game in <strong>borderless windowed mode</strong> (the overlay is not drawn over exclusive fullscreen). Run the installer; if Windows shows <em>“Windows protected your PC”</em>, click <strong>More info</strong> and then <strong>Run anyway</strong>.",
  "s2.title": "Create an account and join the squad",
  "s2.body": "First time only. Click the <strong>Squad</strong> tab and <strong>Abrir panel</strong> (Open panel), or click the tray icon next to the clock. Under <strong>Cuenta</strong> (Account) enter an email and password (at least 8 characters) and click <strong>Crear cuenta</strong> (Create account). Under <strong>Squad</strong> enter your username, paste the <strong>invite code</strong> and click <strong>Unirse</strong> (Join).",
  "s3.title": "Play",
  "s3.li1": "Open the <strong>Squad</strong> tab <strong>before</strong> entering the raid.",
  "s3.li2": "Press the game's screenshot key (PrintScreen by default) every now and then: that is how you share your position with the squad.",
  "s3.li3": "The minimap <strong>does not take clicks</strong>, so it stays out of the game's way. Each marker reads <em>“hace N s”</em> (N s ago).",
  "s3.li4": "It is not a live radar: an old position may be useless. If minutes pass without screenshots, the app warns you.",
  "s4.title": "The squad panel",
  "s4.dt1": "Members",
  "s4.dd1": "Who is in your squad and what they are doing (in a raid and on which map, in the menu, or idle).",
  "s4.dt2": "My quests and items",
  "s4.dd2": "Add the quests you want to do and you will see their items (quantity and whether they must be <em>found in raid</em>). The app can <strong>add and remove quests by itself by reading the game's logs</strong>, with a switch to turn it off; the <strong>Importar desde logs</strong> (Import from logs) button brings in the active quests from the history. For each item enter <strong>“tengo N de M”</strong> (I have N of M). <em>Privacy: only the quest messages from traders are read; never any chat.</em>",
  "s4.dt3": "Squad needs",
  "s4.dd3": "The sum of what the whole group needs. Filter by map and look at <strong>“faltan R de M”</strong> (R of M still missing).",
  "s5.title": "Automatic updates",
  "s5.body": "The app checks for new versions when it opens and every 10 minutes. If there is one and <strong>you are not in a raid</strong>, it shows a 10-second countdown (you can <strong>cancel it</strong>), then installs and restarts by itself. <strong>It never installs during a raid.</strong> You can turn it off under <em>Actualizaciones</em> (Updates).",
  "s6.title": "If something goes wrong",
  "s6.body": "Open the panel and look at <strong>Diagnóstico</strong> (Diagnostics): without showing anything private, it tells you whether it finds the <strong>logs</strong> folder and the <strong>screenshots</strong> folder, which log it reads and what the last event was. If a folder shows ✖, fix the path under <strong>Capturas y logs</strong> (Screenshots and logs) in Settings.",
  "s7.title": "Security and fair play",
  "s7.li1": "The app <strong>only reads</strong> files the game itself writes (screenshots and logs). It does not read the game's memory, inject anything, or send keystrokes or clicks.",
  "s7.li2": "BattlEye does not publish what it allows: <strong>the risk is on each player</strong>.",
  "s7.li3": "It is not a live radar, it is an aid: your position is only shared when you take a screenshot inside a raid.",

  "versions.eyebrow": "History",
  "versions.title": "Previous versions",
  "versions.loading": "Loading versions…",
  "versions.empty": "No versions have been published yet.",
  "versions.ratelimit": "The history cannot be loaded right now (GitHub limit).",
  "versions.error": "Could not load the history.",
  "versions.viewOnGithub": "View on GitHub",
  "versions.latestTag": "(latest)",
  "versions.noNotes": "No notes.",
  "versions.download": "Download v{version}",

  "footer": "A fan project, not affiliated with Battlestate Games. Quest data comes from tarkov.dev. This page uses no cookies or analytics.",
};

const ru = {
  "meta.title": "Tarkov Squad Companion — загрузка и инструкция",
  "meta.description": "Скачайте Tarkov Squad Companion для Windows и узнайте, как им пользоваться: миникарта сквада, общие квесты и предметы.",
  "skip": "Перейти к содержимому",
  "nav.label": "Разделы",
  "nav.download": "Скачать",
  "nav.tutorial": "Инструкция",
  "nav.versions": "Версии",
  "lang.group": "Язык",

  "hero.title": "Знай, где твой сквад, в каждый момент",
  "hero.lead": "Миникарта поверх игры с последней известной позицией каждого напарника — по его последнему скриншоту. <strong>Это не слежение в реальном времени.</strong> Также в приложении есть квесты и предметы, которые нужны скваду. Для Windows 10 и 11.",

  "latest.loading": "Ищем последнюю версию…",
  "latest.label": "Последняя версия",
  "latest.download": "Скачать v{version} для Windows",
  "latest.noInstaller": "У этой версии пока нет установщика.",
  "latest.allDownloads": "Все загрузки на GitHub",
  "latest.empty.title": "Пока не опубликовано ни одной версии.",
  "latest.empty.hint": "Загляните позже: первая версия появится здесь сразу после публикации.",
  "latest.ratelimit.title": "GitHub ограничивает запросы с вашего подключения.",
  "latest.ratelimit.hint": "Подождите несколько минут и перезагрузите страницу или скачайте прямо с GitHub.",
  "latest.error.title": "Не удалось проверить последнюю версию.",
  "latest.error.hint": "Проверьте подключение и перезагрузите страницу или скачайте прямо с GitHub.",

  "warn.title": "Windows покажет предупреждение (SmartScreen)",
  "warn.body": "Программа не подписана платным сертификатом. Если появится <strong>«Windows защитила ваш компьютер»</strong>, нажмите <strong>Подробнее → Выполнить в любом случае</strong>.",
  "risk.title": "Риск с BattlEye",
  "risk.body": "Приложение только читает файлы, которые пишет игра, и не трогает её память, но BattlEye не публикует, что именно он разрешает. Гарантировать, что оверлей ему не помешает, нельзя: <strong>риск лежит на каждом игроке</strong>.",

  "quick.label": "Установка в три шага",
  "quick.1": "Скачайте и запустите установщик (<em>Подробнее → Выполнить в любом случае</em>).",
  "quick.2": "Откройте приложение: вкладка <strong>Squad</strong> появится справа вверху. Создайте аккаунт и войдите в сквад по коду приглашения.",
  "quick.3": "Играйте в <strong>оконном режиме без рамки</strong> и запускайте приложение <strong>до</strong> входа в рейд.",

  "tutorial.eyebrow": "Как пользоваться",
  "tutorial.title": "От установки до рейда за семь шагов",
  "tutorial.lead": "Читайте нужный шаг или идите по линии сверху вниз.",
  "tutorial.counter": "Шаг {n} из 7",
  "mock.caption": "Интерфейс приложения, на испанском",

  "s1.title": "Установка",
  "s1.body": "Нужны Windows 10/11 и игра в <strong>оконном режиме без рамки</strong> (оверлей не рисуется поверх эксклюзивного полноэкранного режима). Запустите установщик; если Windows покажет <em>«Windows защитила ваш компьютер»</em>, нажмите <strong>Подробнее</strong>, а затем <strong>Выполнить в любом случае</strong>.",
  "s2.title": "Создание аккаунта и вход в сквад",
  "s2.body": "Только при первом запуске. Нажмите вкладку <strong>Squad</strong> и <strong>Abrir panel</strong> (открыть панель) или кликните по значку в трее рядом с часами. В разделе <strong>Cuenta</strong> (аккаунт) введите почту и пароль (минимум 8 символов) и нажмите <strong>Crear cuenta</strong> (создать аккаунт). В разделе <strong>Squad</strong> укажите имя пользователя, вставьте <strong>код приглашения</strong> и нажмите <strong>Unirse</strong> (присоединиться).",
  "s3.title": "Игра",
  "s3.li1": "Откройте вкладку <strong>Squad</strong> <strong>до</strong> входа в рейд.",
  "s3.li2": "Время от времени нажимайте клавишу скриншота в игре (по умолчанию PrintScreen): так вы делитесь своей позицией со сквадом.",
  "s3.li3": "Миникарта <strong>не принимает клики</strong> и не мешает игре. На каждой метке написано <em>«hace N s»</em> (N с назад).",
  "s3.li4": "Это не радар в реальном времени: старая позиция может быть бесполезной. Если несколько минут нет скриншотов, приложение предупредит.",
  "s4.title": "Панель сквада",
  "s4.dt1": "Участники",
  "s4.dd1": "Кто в вашем скваде и чем занят (в рейде и на какой карте, в меню или бездействует).",
  "s4.dt2": "Мои квесты и предметы",
  "s4.dd2": "Добавьте квесты, которые хотите выполнить, и увидите нужные предметы (количество и нужно ли находить их <em>в рейде</em>). Приложение умеет <strong>само добавлять и убирать квесты, читая логи</strong> игры; это можно отключить переключателем, а кнопка <strong>Importar desde logs</strong> (импорт из логов) подтягивает активные квесты из истории. Для каждого предмета укажите <strong>«tengo N de M»</strong> («есть N из M»). <em>Конфиденциальность: читаются только сообщения о квестах от торговцев, никаких чатов.</em>",
  "s4.dt3": "Потребности сквада",
  "s4.dd3": "Сумма того, что нужно всей группе. Фильтруйте по карте и смотрите <strong>«faltan R de M»</strong> («не хватает R из M»).",
  "s5.title": "Автоматические обновления",
  "s5.body": "Приложение ищет новые версии при запуске и каждые 10 минут. Если версия есть и <strong>вы не в рейде</strong>, запускается обратный отсчёт в 10 секунд (его можно <strong>отменить</strong>), затем приложение само установится и перезапустится. <strong>Во время рейда оно никогда не устанавливается.</strong> Отключить это можно в разделе <em>Actualizaciones</em> (обновления).",
  "s6.title": "Если что-то не работает",
  "s6.body": "Откройте панель и посмотрите раздел <strong>Diagnóstico</strong> (диагностика): не показывая ничего личного, он сообщает, нашлись ли папка с <strong>логами</strong> и папка со <strong>скриншотами</strong>, какой лог читается и какое событие было последним. Если у папки стоит ✖, исправьте путь в разделе <strong>Capturas y logs</strong> (скриншоты и логи) в настройках.",
  "s7.title": "Безопасность и честная игра",
  "s7.li1": "Приложение <strong>только читает</strong> файлы, которые пишет сама игра (скриншоты и логи). Оно не читает память игры, ничего не внедряет и не отправляет нажатия клавиш и клики.",
  "s7.li2": "BattlEye не публикует, что он разрешает: <strong>риск лежит на каждом игроке</strong>.",
  "s7.li3": "Это не радар в реальном времени, а помощник: ваша позиция передаётся только когда вы делаете скриншот в рейде.",

  "versions.eyebrow": "История",
  "versions.title": "Предыдущие версии",
  "versions.loading": "Загружаем версии…",
  "versions.empty": "Пока не опубликовано ни одной версии.",
  "versions.ratelimit": "Сейчас не удаётся загрузить историю (ограничение GitHub).",
  "versions.error": "Не удалось загрузить историю.",
  "versions.viewOnGithub": "Открыть на GitHub",
  "versions.latestTag": "(последняя)",
  "versions.noNotes": "Без описания.",
  "versions.download": "Скачать v{version}",

  "footer": "Фанатский проект, не связанный с Battlestate Games. Данные о квестах берутся с tarkov.dev. На этой странице нет cookie и аналитики.",
};

export const DICTS = { es, en, ru };

/** "es-MX" / "EN_us" / "ru" → "es" | "en" | "ru", anything else → null. */
export function normalizeLang(tag) {
  const base = String(tag ?? "").toLowerCase().split(/[-_]/)[0];
  return LANGS.includes(base) ? base : null;
}

/** Stored choice wins; otherwise the first supported browser language; otherwise Spanish. */
export function detectLang(navigatorLanguages = [], stored = null) {
  const saved = normalizeLang(stored);
  if (saved) return saved;
  const list = Array.isArray(navigatorLanguages) ? navigatorLanguages : [navigatorLanguages];
  for (const tag of list) {
    const lang = normalizeLang(tag);
    if (lang) return lang;
  }
  return DEFAULT_LANG;
}

export function readStoredLang(storage) {
  try {
    return normalizeLang(storage?.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function storeLang(storage, lang) {
  try {
    storage?.setItem(STORAGE_KEY, lang);
    return true;
  } catch {
    return false;
  }
}

/** Looks a key up (falling back to Spanish, then the key) and fills {placeholders}. */
export function t(lang, key, params = {}) {
  const value = DICTS[lang]?.[key] ?? DICTS[DEFAULT_LANG][key] ?? key;
  return value.replace(/\{(\w+)\}/g, (m, name) => (name in params ? String(params[name]) : m));
}

function setContent(node, value) {
  if (value.includes("<")) node.innerHTML = value;
  else node.textContent = value;
}

/** Applies data-i18n (content) and data-i18n-attr ("attr:key; attr2:key2") inside `root`. */
export function applyTranslations(root, lang) {
  for (const node of root.querySelectorAll("[data-i18n]")) setContent(node, t(lang, node.getAttribute("data-i18n")));
  for (const node of root.querySelectorAll("[data-i18n-attr]")) {
    for (const pair of node.getAttribute("data-i18n-attr").split(";")) {
      const [attr, key] = pair.split(":").map((s) => s.trim());
      if (attr && key) node.setAttribute(attr, t(lang, key));
    }
  }
}

let current = DEFAULT_LANG;
const listeners = new Set();

export const getLang = () => current;
export function onLanguageChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Switches the whole document without reloading: html lang, texts, title, meta, switcher state, storage. */
export function setLanguage(lang, { doc = document, storage = null, persist = true } = {}) {
  const next = normalizeLang(lang) ?? DEFAULT_LANG;
  current = next;
  doc.documentElement.lang = next;
  applyTranslations(doc, next);
  doc.title = t(next, "meta.title");
  for (const btn of doc.querySelectorAll("[data-lang]")) {
    btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === next));
  }
  if (persist) storeLang(storage, next);
  for (const fn of listeners) fn(next);
  return next;
}

/** First load: stored choice, else navigator language, else Spanish. Does not persist an auto-detected value. */
export function initI18n({ doc = document, storage = null, languages = [] } = {}) {
  const lang = detectLang(languages, readStoredLang(storage));
  return setLanguage(lang, { doc, storage, persist: false });
}
