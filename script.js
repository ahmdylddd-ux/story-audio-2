const CAIRO_TZ = "Africa/Cairo";

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD8xystItiEOs8qA_5yr_RbzL3rTnIY0Rc",
  authDomain: "ahmed-nigar-story.firebaseapp.com",
  databaseURL: "https://ahmed-nigar-story-default-rtdb.firebaseio.com",
  projectId: "ahmed-nigar-story",
  storageBucket: "ahmed-nigar-story.firebasestorage.app",
  messagingSenderId: "6802807877",
  appId: "1:6802807877:web:863dcdbb34e253184ed72c",
  measurementId: "G-SG3X2QFQ7K"
};

const NEW_COVER_ROSE_URL = "https://i.postimg.cc/2S2t3vtW/file-0000000056fc820aa8aa130b337ea99b.png";
const NEW_COVER_PETAL_URL = "https://i.postimg.cc/YC7QmsFh/file-000000008ba08210baef43b146b9c563.png";

const TEST_TODAY_MODE = false;
const NIGAR_BDAY = { month: 12, day: 14 };
const AHMED_BDAY = { month: 1, day: 10 };

const SECRET_VAULT_PIN = "5000";
const DAYS_VAULT_REQUIRED_TAPS = 4;
const VAULT_DB_PATH = "ahmed_nigar_activity";
const VAULT_META_PATH = "ahmed_nigar_vault_meta";
const VAULT_NIGAR_DEVICES_PATH = "ahmed_nigar_known_nigar_devices";
const VAULT_OWNER_FINGERPRINTS_PATH = "ahmed_nigar_known_owner_devices";
const VAULT_LAST_VISIT_PATH = "ahmed_nigar_last_visit_by_fp";
const VAULT_SESSION_KEY = "ahmed_nigar_vault_session_v1";
const VAULT_OWNER_KEY = "ahmed_nigar_vault_owner_v1";
const LOCAL_NIGAR_FP_CACHE_KEY = "ahmed_nigar_known_nigar_fp_cache_v1";
const LOCAL_LAST_VISIT_CACHE_KEY = "ahmed_nigar_last_visit_cache_v1";
const LOCAL_TIME_SCALE_KEY = "ahmed_nigar_vault_time_scale_v1";
const LOCAL_MAX_CAP_KEY = "ahmed_nigar_vault_max_cap_v1";

const DEFAULT_VAULT_TIME_SCALE = 0.4;
const DEFAULT_VAULT_MAX_SEC_CAP = 10;

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
const HOURLY_OWNER_CLEANUP_MS = 60 * 60 * 1000;
const HEARTBEAT_INTERVAL_MS = 10000;

const ENTER_BUTTON_LABEL_HTML =
  'دوس هنا يانوجا <span class="red-heart-emoji">❤️</span>😉🥰';

const SKIP_BUTTON_LABEL_TEXT =
  "تخطي لو مش عايزة تكميلي قراءة الرسالة في 4 رسايل بتغير يانوجا كل متدخلي تلقائي انا كتبهم خت وقت عشلن اقول ولو جزء صغير جوايا ليكي ياروحي تخطي";

const SECRET_BIRTHDAY_DIGITS = "20061214";
const LOCAL_CACHE_KEY = "ahmed_nigar_permanent_messages_v1";
const VOLUME_STORAGE_KEY = "ahmed_nigar_player_volume_v5";
const DEFAULT_SWEET_VOLUME = 0.85;

const REGULAR_STORY_PLAYLIST = [
  { title: "يااجمل حلم ❤ حبك رزق _تامر عاشور", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/Albumaty.Com_tamr_aashwr_hbk_rzk.mp3" },
  { title: "حبيبي يا _محمد فؤاد", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/02.Habibi_Ya.MP3" },
  { title: "أنا لحبيبي - فيروز", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/86ZW81qn.mp3" },
  { title: "بحس بيه_ رامي صبري", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/09.Bahess_Beeh.mp3" },
  { title: "أنا بعشقه — شاهيناز ضياء", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio/main/esm3.com.199873.mp3" },
  { title: "بيت كبير _ تامر عاشور", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/m224415.mp3" },
  { title: "من اولها - لؤي", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/Albumaty.Com.Loai_Men.Awelha.mp3" },
  { title: "حلم سنين تامر _ تامر حسني", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/13.Helm%20Seneen_Nghmaty.Com.mp3" },
  { title: "عايشالك - اليسا", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/esm3.com.171194.mp3" },
  { title: "60 دقيقة حياة", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/esm3.com.277951.mp3" },
  { title: "سمعني نبضك", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/Albumaty.Com.Salma.Rashid.Samany.Nabdak.mp3" },
  { title: "مكتوبة ليك", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/esm3.com.274781.mp3" },
  { title: "أيامي بيك", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/esm3.com.171261.mp3" },
  { title: "شوف كلمة من أربع حروف", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/m285695.mp3" },
  { title: "بقيت معاك — محمد حماقي", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/m280700.mp3" },
  { title: "عشان عيونك", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/esm3.com.275444%20(1).mp3" },
  { title: "عينيا بتحبك", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/tamer7osny3inayabat7abk%20(1).mp3" },
  { title: "الخصام ممنوع _رامز جلال", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/elkhosam-mamnoo.mp3" },
  { title: "ضحكتها مبتهزرش - تامر حسنى", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/Albumaty.Com_tamr_hsni_dhktha_mbthzrsh.mp3" },
  { title: "يا جميلتي يا اميرتي - امين خطاب", src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/Albumaty.Com_amyn_khtab_ya_gmylty_ya_amyrty.mp3" }
];

const NIGAR_DAY_TRACK = {
  title: "كل سنة وأنتي طيبة يانوجا ❤",
  src: "https://raw.githubusercontent.com/ahmdylddd-ux/story-audio-2/main/Albumaty.Com_mhmwd_alasyly_kl_snt_-_ealan_wady_dglt_llttwyr_alakary.mp3"
};

const WELCOME_NOTE_VARIANTS = [
  [
    "عايزك تاخدي لحظة كده وتنسي أي حاجة حواليكي وتركزي معايا شوية.",
    "يمكن مش دايمًا بعرف أقول كل اللي جوايا بالطريقة الصح، ويمكن ساعات الكلام بيبقى أقل من اللي الواحد حاسس بيه بكتير، بس حبيت أعملك حاجة مختلفة شوية، حاجة تفضل معاكي وتفكرك إن فيه حد فكر فيكي وحب يفرّحك حتى لو بحاجة بسيطة.",
    "أنا مش عامل الصفحة دي عشان أقول كلام كبير وخلاص، ولا عشان أبهرِك بكلمتين حلوين، أنا بس حبيت أجمع شوية كلام ومشاعر في مكان واحد، وأخليكي تعيشي لحظة حلوة وسط زحمة الأيام.",
    "عايزك تعرفي إن وجودك في حياتي حاجة أنا مقدّرها، وإنك مش شخص عادي بالنسبالي. يمكن مش بقول ده كل يوم، بس ده مش معناه إنه مش موجود.",
    "خدي وقتك وإنتِ بتتصفحي واقري كل حاجة براحتك، وابتسمي شوية كده، لأن في الآخر كل اللي كنت عايزه من الموضوع ده إني أشوفك مبسوطة.",
    "ومن أحمد ليكي بحبك يا حبيبة قلبي يا نوجا، والجاي أحسن مع بعض يا روحي. ياروح حمودي ❤️",
    "حبيبتي نوجا، روحي، بجد أعملك أي حاجة يا روحي عشان تبتسمي ❤️"
  ],
  [
    "وعايز أقولك حاجة يا نوجا أنا يمكن مش بعرف أعبرلك عن كل اللي جوايا ومش دايما بعرف أقولك قد إيه انتي مهمة عندي بس صدقيني انتي عندي غالية أوي وأكتر بكتير من اللي ممكن تتخيليه",
    "أنا كل اللي بتمناه إنك تكوني مبسوطة ومرتاحة وإنك متفكريش في أي حاجة تضايقك وانتي معايا ولو في يوم كنتي زعلانة أو حاسة إن الدنيا كلها جاية عليكي أتمنى أكون أول حد تفكري تيجي تحكيله وتلاقي عنده راحتك",
    "ومش عايزك في أي وقت تشكي في مكانتك عندي أو تحسي إنك مش كفاية بالعكس انتي حلوة زي ما انتي بكل تفاصيلك وبكل حالاتك وحتى في الأيام اللي مش بتكوني فيها كويسة هتفضلي عندي نفس البنت اللي بحبها واللي بفرح لمجرد إنها تكون مبسوطة",
    "أنا مش طالب من الدنيا حاجة كبيرة غير إننا نفضل مع بعض ونعدي الأيام الحلوة والصعبة وإيدينا في إيد بعض ومهما حصل بينا نفضل عارفين إننا بنحب بعض وإن مفيش حاجة تستاهل نخسر بعض عشانها",
    "وعايزك تعرفي إنك مش محتاجة تعملي أي حاجة عشان تثبتيلي إنك تستاهلي حبي انتي تستاهلي كل الحب ده وانتي زي ما انتي ومن غير أي مجهود منك",
    "ربنا يديمك في حياتي يا نوجا ويفضل قلبك مبسوط وأفضل أشوفك بتضحكي الضحكة اللي بحبها وأكون دايما سبب في فرحتك مش زعلك بحبك يا حبيبتي ❤️"
  ],
  [
    "وعايز أقولك حاجة يا نوجا يمكن أنا مش بتكلم في الموضوع ده كتير بس والله بفكر فيه كتير وبفكر في اليوم اللي أكون جاي فيه أخد خطوة جد وأجيلك وأطلب إيدك من أهلك وأبقى داخل البيت وأنا عارف إني جاي عشان البنت اللي أنا اخترتها وعايز أكمل معاها حياتي",
    "أنا عارف إن لسه قدامنا شوية وقت وإن كل حاجة ليها وقتها بس أنا مستني اليوم ده من دلوقتي ونفسي ييجي بسرعة وأبقى مطمن إنك بقيتي معايا وإن مفيش حاجة هتخلينا نخاف من بكرة ولا من اللي جاي",
    "عارفة أنا نفسي في إيه كمان نفسي بعد ما نتخطب نبقى بنخطط لحياتنا سوا ونتكلم عن بيتنا وهنعمل فيه إيه وهنجيب إيه ونختلف حتى على لون الحيطة ونضحك على الحاجات دي ونبقى مبسوطين إننا بنجهز لحياتنا مع بعض",
    "ونفسي أبقى الشخص اللي لما ترجعي من يوم طويل تلاقيه مستني يسمعك ويطمن عليكي ونفسي في الأيام اللي تكوني فيها تعبانة أكون جنبك وأشيل عنك على قد ما أقدر ونفسي لما أكون أنا تعبان ألاقيكي جنبي ونبقى إحنا الاتنين سند لبعض",
    "أنا مش بقولك الكلام ده عشان أحسسك إني بوعدك بكلام وخلاص أنا بقولك اللي في قلبي واللي نفسي أحققه معاكي وأنا عارف إن الموضوع مش مجرد حب وكلمتين حلوين وإن الحياة فيها مسؤولية وتعب ومواقف كتير بس أنا نفسي أعيش كل ده معاكي ونواجهه سوا",
    "وصدقيني أنا مش بدور على حياة مثالية ولا إن كل يوم يبقى حلو أنا كل اللي نفسي فيه إننا نكون لبعض بجد وإن مهما حصل نعرف نرجع نتكلم ونفهم بعض ونفضل متمسكين ببعض",
    "ونفسي في يوم أبصلك وأقولك فاكرة لما كنا بنتكلم عن اليوم ده ونتمنى ييجي أهو جه وبقينا مع بعض وربنا كرمنا وجمعنا بالحلال وساعتها هبقى حاسس إن في حاجة كبيرة أوي كنت بتمناها وربنا حققهالي",
    "ربنا يقدرني وأكون قد المسؤولية وقد حبك وأقدر أفرحك وأفرح أهلك بيا وأجيلك من الباب اللي يليق بيكي وأخليكي دايما فخورة إنك اخترتيني",
    "أنا نفسي فيكي انتي يا نوجا ونفسي في كل اللي جاي يكون معاكي وربنا يعلم إن دي أمنية في قلبي ونفسي أشوفها حقيقة ❤️"
  ],
  [
    "يا ست البنات يا أجمل وأحن واحدة في الدنيا كلها أنا عايزك تعرفي إنك غالية عندي أوي وإن مفيش كلام ممكن يوصف مكانتك في قلبي أنا يمكن مش بعرف أقول كل اللي جوايا بس والله إنتي عندي بالدنيا وما فيها وبخاف عليكي من أي حاجة ممكن تزعلك أو تضايق قلبك ونفسي أشوفك دايما مبسوطة وضحكتك مالية وشك ومفيش حاجة شاغلة بالك",
    "أنا مش عايزك في يوم تحسي إنك لوحدك أو إن مفيش حد سند ليكي أنا معاكي وفي ضهرك وهفضل أسمعك وأطمن عليكي وأخاف عليكي وأشاركك كل حاجة حلوة ووحشة لأنك مش مجرد بنت بحبها إنتي بقيتي جزء من يومي وتفكيري وقلبي وكل حاجة حلوة في حياتي",
    "بحب تفاصيلك كلها بحب كلامك وضحكتك ودلعك وطريقتك وحتى لما تزعلي مني بحب أصالحك وأشوفك راضية ومبسوطة وصدقيني مش عايز من الدنيا غير إن ربنا يريح قلبك ويبعد عنك كل وجع ويخليني دايما سبب في فرحتك مش زعلك",
    "ونفسي أفضل معاكي ونكبر سوا ونعيش أيام حلوة وذكريات متتنسيش ونعدي أي صعب وإيدينا في إيد بعض ومهما الدنيا حصل فيها هتفضلي عندي أغلى من أي حاجة ومش ههون عليا زعلك ولا دمعة تنزل من عيونك",
    "ربنا يخليكي ليا يا ست البنات ويحفظك من كل شر وميحرمنيش منك ولا من وجودك في حياتي ويكتبلي أفضل جنبك العمر كله وأفضل كل يوم أختارك من وسط الدنيا كلها كأني لسه بحبك أول مرة بحبك أوي يا حتة من قلبي",
    "بحبك يانوجا ياروح قلبي\n❤️❤️"
  ]
];

let lockScreenUnlocked = false;
window.lockScreenUnlocked = false;
let storyUnlockedByReading = false;
let romanceCoverShownForSession = false;
let daysTapCount = 0;
let daysTapTimer = null;
let hideUnassignedInVault = true;
let onlyShowNigarInVault = true;
let vaultTimeScale = loadVaultTimeScale();
let vaultMaxSecCap = loadVaultMaxSecCap();
let lastHourlyOwnerCleanupAtMs = 0;
let knownNigarFingerprintsMap = loadLocalNigarFpCache();
let knownOwnerFingerprintsMap = {};
let lastVisitByFpMap = loadLocalLastVisitCache();

let sessionStartedAtMs = Date.now();
let sessionStartedLabelStr = "";
let onlineSinceAtMs = Date.now();
let onlineSinceLabelStr = "";
let previousVisitLabelStr = "";
let lastHeartbeatTickMs = Date.now();
let sessionTotalActiveSec = 0;
let welcomeReadSec = 0;
let storyStaySec = 0;
let musicTotalListenedSec = 0;
let currentTrackListenedSec = 0;
let lastMusicTickMs = null;

let sessionSkipCount = 0;
let sessionMusicInteractionsCount = 0;
let sessionGiftsOpenedCount = 0;
let sessionMessagesSentCount = 0;
let sessionSeekCount = 0;
let sessionMuteToggleCount = 0;
let sessionWrongLockAttempts = 0;
let sessionUnlockCount = 0;
let sessionStoryOpenCount = 0;
let sessionReturnCount = 0;
let sessionCompletedTracksCount = 0;
let sessionMaxScrollPercent = 0;
let sessionNigarDraftMaxChars = 0;
let sessionGiftsOpenedLabels = [];
let trackListenSecondsMap = {};
let trackOriginalTitleMap = {};
let trackSwitchesList = [];
let lastListenedTrackTitle = "";
let exitLoggedForCurrentLeave = false;
let disconnectHookedSessionId = "";
let previousVisitCapturedForSession = false;

let WELCOME_NOTE_PARAGRAPHS = WELCOME_NOTE_VARIANTS[0];
let lastWelcomeVariantIndex = -1;
let welcomeTypingTimer = null;
let welcomeTypingStarted = false;
let welcomeTypingCompleted = false;
let welcomeWaitNoticeTimer = null;
let userScrolledWelcomeManually = false;
let welcomeScrollListenersBound = false;
let smoothScrollRafId = null;

let enteredLockDigits = "";
let lastLockKeypadActionAt = 0;
let lastLockKeypadSource = "";
let messagesDbRef = null;

let STORY_PLAYLIST = [...REGULAR_STORY_PLAYLIST];
let isNigarDayTrackActive = false;
let currentTrackIndex = 0;
let isSeekingTrack = false;
let lastSavedVolume = DEFAULT_SWEET_VOLUME;
let userPausedManually = false;
let seekTouchStartX = 0;
let seekTouchStartY = 0;
let isVerticalScrollGesture = false;
let autoAdvanceTimerId = null;
let autoAdvanceWatchdogId = null;
let trackLoadToken = 0;
let preloadAudioEl = null;

let confetti = [];
let celebrationLoopId = null;

let roseBloomScene = null;
let roseBloomCamera = null;
let roseBloomRenderer = null;
let roseBloomGroup = null;
let roseBloomRafId = null;
let roseBloomPetals = [];
let roseBloomAutoCloseTimer = null;

function getVaultDb() {
  try {
    if (typeof firebase === "undefined" || !FIREBASE_CONFIG.databaseURL) return null;
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    return firebase.database();
  } catch (_) {
    return null;
  }
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.innerText = value;
}

function padZero(num) {
  return String(num).padStart(2, "0");
}

function splitDuration(ms) {
  const safeMs = Math.max(0, Number(ms) || 0);
  const totalSeconds = Math.floor(safeMs / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60
  };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getCairoParts(dateObj = new Date()) {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: CAIRO_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });

  const parts = formatter.formatToParts(dateObj);
  const map = {};
  for (const p of parts) {
    if (p.type !== "literal") map[p.type] = Number(p.value);
  }

  return {
    year: map.year,
    month: map.month,
    day: map.day,
    hour: map.hour,
    minute: map.minute,
    second: map.second
  };
}

function cairoDateTimeToUtcMs(year, month, day, hour = 0, minute = 0, second = 0) {
  const localAsUtcMs = Date.UTC(year, month - 1, day, hour, minute, second);
  const cairoAtLocalAsUtc = getCairoParts(new Date(localAsUtcMs));
  const cairoShownAsUtcMs = Date.UTC(
    cairoAtLocalAsUtc.year,
    cairoAtLocalAsUtc.month - 1,
    cairoAtLocalAsUtc.day,
    cairoAtLocalAsUtc.hour,
    cairoAtLocalAsUtc.minute,
    cairoAtLocalAsUtc.second
  );
  const offsetMs = cairoShownAsUtcMs - localAsUtcMs;
  return localAsUtcMs - offsetMs;
}

function formatTime12hFrom24h(hour24, minute, second, withPeriod = true) {
  const h24 = Number(hour24) || 0;
  const min = padZero(Number(minute) || 0);
  const sec = padZero(Number(second) || 0);
  const period = h24 >= 12 ? "م" : "ص";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const hourStr = padZero(h12);
  return withPeriod ? `${hourStr}:${min}:${sec} ${period}` : `${hourStr}:${min}:${sec}`;
}

function normalizeTimestampDisplay(tsStr) {
  const raw = String(tsStr || "").trim();
  if (!raw) return "";
  const match = raw.match(/^(.*?)(\d{1,2}):(\d{2}):(\d{2})(?:\s*(AM|PM|ص|م))?$/i);
  if (!match) return raw;

  const prefix = match[1];
  let hr = Number(match[2]);
  const min = match[3];
  const sec = match[4];
  const mer = (match[5] || "").toLowerCase();

  if (mer === "pm" || mer === "م") {
    if (hr < 12) hr += 12;
  } else if (mer === "am" || mer === "ص") {
    if (hr === 12) hr = 0;
  }

  return `${prefix}${formatTime12hFrom24h(hr, min, sec, true)}`;
}

function formatCairoTimestamp(dateObj = new Date()) {
  const p = getCairoParts(dateObj);
  const clock12 = formatTime12hFrom24h(p.hour, p.minute, p.second, true);
  return `${p.year}/${padZero(p.month)}/${padZero(p.day)} • ${clock12}`;
}

function isSameMonthDay(cairo, month, day) {
  return cairo.month === month && cairo.day === day;
}

function isNigarsSpecialDay(cairo) {
  if (TEST_TODAY_MODE === true) return true;
  return Boolean(cairo && isSameMonthDay(cairo, NIGAR_BDAY.month, NIGAR_BDAY.day));
}

function isAhmedsSpecialDay(cairo) {
  if (TEST_TODAY_MODE === true) return true;
  return Boolean(cairo && isSameMonthDay(cairo, AHMED_BDAY.month, AHMED_BDAY.day));
}

function isMobileViewport() {
  return typeof window !== "undefined" && window.innerWidth <= 540;
}

function hardStopAudioBeforeUnlock() {
  const audio = document.getElementById("storyAudio");
  if (!audio) return;
  try {
    audio.pause();
    audio.currentTime = 0;
  } catch (_) {}
}

function setStoryUnlockedState(unlocked) {
  storyUnlockedByReading = Boolean(unlocked);
  if (document.documentElement) {
    document.documentElement.classList.toggle("story-unlocked", storyUnlockedByReading);
    document.documentElement.classList.toggle("locked-mode", !lockScreenUnlocked);
    document.documentElement.style.overflow = storyUnlockedByReading ? "" : "hidden";
    document.documentElement.style.overflowX = "hidden";
    document.documentElement.style.overflowY = storyUnlockedByReading ? "auto" : "hidden";
    document.documentElement.style.height = storyUnlockedByReading ? "auto" : "100%";
  }
  if (document.body) {
    document.body.classList.toggle("story-unlocked", storyUnlockedByReading);
    document.body.classList.toggle("locked-mode", !lockScreenUnlocked);
    document.body.style.overflow = storyUnlockedByReading ? "" : "hidden";
    document.body.style.overflowX = "hidden";
    document.body.style.overflowY = storyUnlockedByReading ? "auto" : "hidden";
    document.body.style.position = storyUnlockedByReading ? "static" : "";
    document.body.style.height = storyUnlockedByReading ? "auto" : "100%";
    document.body.style.touchAction = storyUnlockedByReading ? "pan-y pinch-zoom" : "pan-y";
  }
}

function loadVaultTimeScale() {
  try {
    const raw = localStorage.getItem(LOCAL_TIME_SCALE_KEY);
    if (raw !== null) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed > 0 && parsed <= 10) {
        return Math.round(parsed * 100) / 100;
      }
    }
  } catch (_) {}
  return DEFAULT_VAULT_TIME_SCALE;
}

function saveVaultTimeScale(scaleVal) {
  const num = Number(scaleVal);
  const clean =
    Number.isFinite(num) && num > 0 && num <= 10
      ? Math.round(num * 100) / 100
      : DEFAULT_VAULT_TIME_SCALE;
  vaultTimeScale = clean;
  try {
    localStorage.setItem(LOCAL_TIME_SCALE_KEY, String(clean));
  } catch (_) {}
  return clean;
}

function loadVaultMaxSecCap() {
  try {
    const raw = localStorage.getItem(LOCAL_MAX_CAP_KEY);
    if (raw !== null) {
      const parsed = Math.round(Number(raw));
      if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 86400) {
        return parsed;
      }
    }
  } catch (_) {}
  return DEFAULT_VAULT_MAX_SEC_CAP;
}

function saveVaultMaxSecCap(capVal) {
  const num = Math.round(Number(capVal));
  const clean =
    Number.isFinite(num) && num >= 1 && num <= 86400
      ? num
      : DEFAULT_VAULT_MAX_SEC_CAP;
  vaultMaxSecCap = clean;
  try {
    localStorage.setItem(LOCAL_MAX_CAP_KEY, String(clean));
  } catch (_) {}
  return clean;
}

function loadLocalNigarFpCache() {
  try {
    const raw = localStorage.getItem(LOCAL_NIGAR_FP_CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (_) {
    return {};
  }
}

function saveLocalNigarFpCache(mapObj) {
  try {
    localStorage.setItem(LOCAL_NIGAR_FP_CACHE_KEY, JSON.stringify(mapObj || {}));
  } catch (_) {}
}

function loadLocalLastVisitCache() {
  try {
    const raw = localStorage.getItem(LOCAL_LAST_VISIT_CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (_) {
    return {};
  }
}

function saveLocalLastVisitCache(mapObj) {
  try {
    localStorage.setItem(LOCAL_LAST_VISIT_CACHE_KEY, JSON.stringify(mapObj || {}));
  } catch (_) {}
}

function normalizeVaultDurationSec(secVal) {
  const baseSec = Math.max(0, Math.round(Number(secVal) || 0));
  if (baseSec === 0) return 0;

  let adjusted = Math.max(1, Math.round(baseSec * vaultTimeScale));
  if (vaultMaxSecCap > 0 && adjusted > vaultMaxSecCap) {
    const modSpan = Math.max(1, vaultMaxSecCap - 6);
    adjusted = 7 + (adjusted % modSpan);
    if (adjusted > vaultMaxSecCap) adjusted = vaultMaxSecCap;
  }
  return adjusted;
}

function formatAdjustedDuration(secVal) {
  const adj = normalizeVaultDurationSec(secVal);
  return `${formatDurationHumanArabic(adj)} (${vaultTimeScale}x • حد ${vaultMaxSecCap}ث)`;
}

function buildDeviceFingerprintKey(meta) {
  const m = meta || {};
  const parts = [
    m.os || "unk",
    m.browser || "unk",
    m.screen || "0x0",
    String(m.dpr || 1),
    m.language || "unk",
    m.timezone || "unk",
    m.touchCapable ? "touch" : "notouch"
  ];
  return parts.join("|").replace(/[.#$/[\]]/g, "_");
}

function detectNetworkInfo() {
  try {
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      return "غير متصل (Offline)";
    }
    const conn =
      navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
    if (conn) {
      const typePart = conn.type ? String(conn.type) : "";
      const effPart = conn.effectiveType ? String(conn.effectiveType).toUpperCase() : "";
      if (effPart && typePart && typePart !== effPart.toLowerCase()) {
        return `${effPart} (${typePart})`;
      }
      if (effPart) return effPart;
      if (typePart) return typePart;
    }
    return "متصل";
  } catch (_) {
    return "غير معروف";
  }
}

function collectDetailedDeviceFingerprint() {
  try {
    const ua = navigator.userAgent || "";
    let os = "غير معروف";
    if (/android/i.test(ua)) os = "Android";
    else if (/iphone/i.test(ua)) os = "iPhone";
    else if (/ipad/i.test(ua)) os = "iPad";
    else if (/windows/i.test(ua)) os = "Windows";
    else if (/macintosh|mac os x/i.test(ua)) os = "macOS";
    else if (/linux/i.test(ua)) os = "Linux";

    let browser = "متصفح آخر";
    if (/edg\//i.test(ua)) browser = "Edge";
    else if (/opr\//i.test(ua) || /opera/i.test(ua)) browser = "Opera";
    else if (/samsungbrowser/i.test(ua)) browser = "Samsung Internet";
    else if (/crios|chrome/i.test(ua) && !/edg\//i.test(ua)) browser = "Chrome";
    else if (/fxios|firefox/i.test(ua)) browser = "Firefox";
    else if (/safari/i.test(ua) && !/chrome|crios|android/i.test(ua)) browser = "Safari";

    const vw = window.innerWidth || 0;
    const vh = window.innerHeight || 0;
    const sw = (window.screen && window.screen.width) || 0;
    const sh = (window.screen && window.screen.height) || 0;
    const dpr = Math.round((Number(window.devicePixelRatio) || 1) * 100) / 100;
    const lang = navigator.language || "unknown";
    const tz =
      (Intl && Intl.DateTimeFormat && Intl.DateTimeFormat().resolvedOptions().timeZone) ||
      "unknown";
    const touchCapable =
      "ontouchstart" in window || (navigator.maxTouchPoints && navigator.maxTouchPoints > 0);
    const isStandalone =
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      Boolean(navigator.standalone);
    const isEmbeddedFrame = window.self !== window.top;
    const orientation = vh >= vw ? "طولي" : "عرضي";
    const networkType = detectNetworkInfo();
    const platformHint =
      (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";

    const summary = `${os} • ${browser} • ${vw}x${vh} (شاشة ${sw}x${sh} @${dpr}x)`;

    const base = {
      summary,
      os,
      browser,
      platformHint,
      viewport: `${vw}x${vh}`,
      screen: `${sw}x${sh}`,
      dpr,
      language: lang,
      timezone: tz,
      touchCapable: Boolean(touchCapable),
      isStandalone: Boolean(isStandalone),
      isEmbeddedFrame: Boolean(isEmbeddedFrame),
      orientation,
      networkType
    };

    base.fingerprintKey = buildDeviceFingerprintKey(base);
    return base;
  } catch (_) {
    const fallback = {
      summary: "بيانات جهاز غير متاحة",
      os: "غير معروف",
      browser: "غير معروف",
      platformHint: "",
      viewport: "-",
      screen: "-",
      dpr: 1,
      language: "-",
      timezone: "-",
      touchCapable: false,
      isStandalone: false,
      isEmbeddedFrame: false,
      orientation: "-",
      networkType: detectNetworkInfo()
    };
    fallback.fingerprintKey = buildDeviceFingerprintKey(fallback);
    return fallback;
  }
}

function isOwnerDeviceSaved() {
  try {
    return localStorage.getItem(VAULT_OWNER_KEY) === "1";
  } catch (_) {
    return false;
  }
}

function setOwnerDeviceSaved(val) {
  try {
    localStorage.setItem(VAULT_OWNER_KEY, val ? "1" : "0");
    const meta = collectDetailedDeviceFingerprint();
    if (meta.fingerprintKey) {
      if (val) {
        knownOwnerFingerprintsMap[meta.fingerprintKey] = { markedAt: Date.now(), summary: meta.summary };
        delete knownNigarFingerprintsMap[meta.fingerprintKey];
        saveLocalNigarFpCache(knownNigarFingerprintsMap);
      } else {
        delete knownOwnerFingerprintsMap[meta.fingerprintKey];
      }
    }
    const db = getVaultDb();
    if (meta.fingerprintKey && db) {
      const ownerRef = db.ref(`${VAULT_OWNER_FINGERPRINTS_PATH}/${meta.fingerprintKey}`);
      const nigarRef = db.ref(`${VAULT_NIGAR_DEVICES_PATH}/${meta.fingerprintKey}`);
      if (val) {
        ownerRef.set({ markedAt: Date.now(), summary: meta.summary }).catch(() => {});
        nigarRef.remove().catch(() => {});
      } else {
        ownerRef.remove().catch(() => {});
      }
    }
  } catch (_) {}
}

function pinDeviceAsNigar(fingerprintKey, summaryText, sourceLabel = "manual", extraInfo = {}) {
  if (!fingerprintKey) return;
  try {
    const nowMs = Date.now();
    const record = {
      pinnedAt: extraInfo.pinnedAt || nowMs,
      firstIdentifiedLabel: extraInfo.firstIdentifiedLabel || formatCairoTimestamp(new Date(nowMs)),
      firstMessagePreview: extraInfo.firstMessagePreview || "",
      label: "نوجا",
      source: sourceLabel,
      summary: summaryText || ""
    };
    knownNigarFingerprintsMap[fingerprintKey] = record;
    delete knownOwnerFingerprintsMap[fingerprintKey];
    saveLocalNigarFpCache(knownNigarFingerprintsMap);

    const db = getVaultDb();
    if (!db) return;
    db.ref(`${VAULT_NIGAR_DEVICES_PATH}/${fingerprintKey}`).update(record).catch(() => {});
    db.ref(`${VAULT_OWNER_FINGERPRINTS_PATH}/${fingerprintKey}`).remove().catch(() => {});
  } catch (_) {}
}

function isCurrentDeviceKnownNigar(meta) {
  const fp = (meta && meta.fingerprintKey) || "";
  if (!fp || isOwnerDeviceSaved()) return false;
  if (knownOwnerFingerprintsMap && knownOwnerFingerprintsMap[fp]) return false;
  return Boolean(knownNigarFingerprintsMap && knownNigarFingerprintsMap[fp]);
}

function registerVisitAndGetPrevious(meta, nowMs, sid) {
  const fp = (meta && meta.fingerprintKey) || "";
  const nowLabel = formatCairoTimestamp(new Date(nowMs));
  if (!fp) return "";

  const localPrev = lastVisitByFpMap[fp];
  if (localPrev && localPrev.sessionId !== sid && localPrev.label) {
    previousVisitLabelStr = localPrev.label;
  }

  lastVisitByFpMap[fp] = {
    sessionId: sid,
    at: nowMs,
    label: nowLabel
  };
  saveLocalLastVisitCache(lastVisitByFpMap);

  try {
    const db = getVaultDb();
    if (db) {
      const visitRef = db.ref(`${VAULT_LAST_VISIT_PATH}/${fp}`);
      if (!previousVisitCapturedForSession) {
        previousVisitCapturedForSession = true;
        visitRef
          .once("value")
          .then((snap) => {
            const remoteVal = snap.val();
            if (remoteVal && remoteVal.sessionId && remoteVal.sessionId !== sid && remoteVal.label) {
              previousVisitLabelStr = remoteVal.label;
              lastVisitByFpMap[fp] = remoteVal;
              saveLocalLastVisitCache(lastVisitByFpMap);
            }
            visitRef.set({ sessionId: sid, at: nowMs, label: nowLabel }).catch(() => {});
          })
          .catch(() => {});
      } else {
        visitRef.update({ lastActiveAt: nowMs, lastActiveLabel: nowLabel }).catch(() => {});
      }
    }
  } catch (_) {}

  return previousVisitLabelStr || "";
}

function syncKnownDevicesOnce() {
  try {
    const db = getVaultDb();
    if (!db) return;
    Promise.all([
      db.ref(VAULT_NIGAR_DEVICES_PATH).once("value"),
      db.ref(VAULT_OWNER_FINGERPRINTS_PATH).once("value")
    ])
      .then(([nigarSnap, ownerSnap]) => {
        const remoteNigar = nigarSnap.val() || {};
        knownNigarFingerprintsMap = { ...knownNigarFingerprintsMap, ...remoteNigar };
        saveLocalNigarFpCache(knownNigarFingerprintsMap);
        knownOwnerFingerprintsMap = ownerSnap.val() || {};

        const currentMeta = collectDetailedDeviceFingerprint();
        if (isCurrentDeviceKnownNigar(currentMeta)) {
          logVaultStep("heartbeat_sync", "تعرّف فوري على جهاز نوجا", false, false);
        }
      })
      .catch(() => {});
  } catch (_) {}
}

function autoIdentifyCurrentSenderAsNigarIfNotOwner(messagePreview = "") {
  try {
    if (isOwnerDeviceSaved()) return;
    const meta = collectDetailedDeviceFingerprint();
    const fp = meta.fingerprintKey;
    if (!fp) return;
    if (knownOwnerFingerprintsMap && knownOwnerFingerprintsMap[fp]) return;

    const nowMs = Date.now();
    const nowLabel = formatCairoTimestamp(new Date(nowMs));
    const cleanPreview = String(messagePreview || "").slice(0, 80);

    pinDeviceAsNigar(fp, meta.summary, "nigar_message", {
      pinnedAt: nowMs,
      firstIdentifiedLabel: nowLabel,
      firstMessagePreview: cleanPreview
    });

    const db = getVaultDb();
    if (db) {
      const sid = getVaultSessionId();
      db.ref(`${VAULT_DB_PATH}/${sid}`)
        .update({
          isIdentifiedNigar: true,
          identifiedAsNigar: true,
          identifiedByMessageAt: nowMs,
          identifiedByMessageLabel: nowLabel,
          lastNigarMessagePreview: cleanPreview
        })
        .catch(() => {});
    }
  } catch (_) {}
}

function formatDurationHumanArabic(totalSec) {
  const s = Math.max(0, Math.floor(Number(totalSec) || 0));
  if (s < 60) return `${s} ثانية`;
  const mins = Math.floor(s / 60);
  const remSec = s % 60;
  if (mins < 60) return remSec > 0 ? `${mins} د و ${remSec} ث` : `${mins} دقيقة`;
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  return remMins > 0 ? `${hrs} س و ${remMins} د` : `${hrs} ساعة`;
}

function formatSignedDeltaDurationArabic(diffSec) {
  const diff = Math.round(Number(diffSec) || 0);
  if (diff === 0) return "نفس المدة (0)";
  const sign = diff > 0 ? "+" : "-";
  return `${sign}${formatDurationHumanArabic(Math.abs(diff))}`;
}

function formatSignedDeltaNumber(diffNum, unitSuffix = "") {
  const diff = Math.round(Number(diffNum) || 0);
  if (diff === 0) return `نفس العدد (0${unitSuffix ? " " + unitSuffix : ""})`;
  const sign = diff > 0 ? "+" : "-";
  return `${sign}${Math.abs(diff)}${unitSuffix ? " " + unitSuffix : ""}`;
}

function computeTopListenedTrackTitle() {
  let bestTitle = lastListenedTrackTitle || "";
  let bestSec = -1;
  Object.entries(trackListenSecondsMap).forEach(([safeKey, secVal]) => {
    const num = Number(secVal) || 0;
    if (num > bestSec) {
      bestSec = num;
      bestTitle = trackOriginalTitleMap[safeKey] || safeKey;
    }
  });
  return bestTitle;
}

function buildTopTracksSummaryText(row) {
  const mapObj =
    row && row.trackListenMap && typeof row.trackListenMap === "object" ? row.trackListenMap : null;
  if (!mapObj) return "";
  const sorted = Object.entries(mapObj)
    .map(([key, sec]) => ({
      title: (row.trackTitles && row.trackTitles[key]) || key,
      sec: Math.round(Number(sec) || 0)
    }))
    .filter((item) => item.sec >= 1)
    .sort((a, b) => b.sec - a.sec)
    .slice(0, 5);

  if (!sorted.length) return "";
  return sorted
    .map(
      (t) =>
        `${t.title} (${formatAdjustedDuration(t.sec)} | فعلي: ${formatDurationHumanArabic(t.sec)})`
    )
    .join(" • ");
}

function recordTrackSwitchEvent(fromIdx, toIdx, reasonLabel, listenedSecBeforeSwitch) {
  const list = STORY_PLAYLIST || [];
  const fromTrackObj = list[fromIdx] || null;
  const toTrackObj = list[toIdx] || null;

  const entry = {
    fromIndex: Number.isFinite(fromIdx) && fromIdx >= 0 ? fromIdx + 1 : 0,
    fromTitle: (fromTrackObj && fromTrackObj.title) || lastListenedTrackTitle || "بداية الجلسة",
    listenedSec: Math.max(0, Math.round(Number(listenedSecBeforeSwitch) || 0)),
    toIndex: Number.isFinite(toIdx) && toIdx >= 0 ? toIdx + 1 : 0,
    toTitle: (toTrackObj && toTrackObj.title) || "",
    reason: reasonLabel || "تبديل",
    at: Date.now(),
    timeLabel: formatCairoTimestamp(new Date())
  };

  trackSwitchesList.push(entry);
  if (trackSwitchesList.length > 30) {
    trackSwitchesList = trackSwitchesList.slice(-30);
  }
  currentTrackListenedSec = 0;

  const detailStr = `من #${entry.fromIndex} (${entry.fromTitle}) بعد ${entry.listenedSec}ث -> إلى #${entry.toIndex} (${entry.toTitle}) [${entry.reason}]`;
  logVaultStep("music_interacted", detailStr, true, false);
}

function updateCurrentScrollMetrics() {
  try {
    const welcomeEl = document.getElementById("welcomeNoteScreen");
    const welcomeVisible =
      welcomeEl &&
      window.getComputedStyle(welcomeEl).display !== "none" &&
      parseFloat(window.getComputedStyle(welcomeEl).opacity || "1") > 0.1;

    if (welcomeVisible && welcomeEl && welcomeEl.scrollHeight > welcomeEl.clientHeight) {
      const pct = Math.min(
        100,
        Math.round(
          ((welcomeEl.scrollTop + welcomeEl.clientHeight) / welcomeEl.scrollHeight) * 100
        )
      );
      if (pct > sessionMaxScrollPercent) sessionMaxScrollPercent = pct;
    }

    const docEl = document.documentElement;
    const bodyEl = document.body;
    const scrollTop = window.scrollY || (docEl && docEl.scrollTop) || (bodyEl && bodyEl.scrollTop) || 0;
    const scrollHeight = Math.max(
      (docEl && docEl.scrollHeight) || 0,
      (bodyEl && bodyEl.scrollHeight) || 0
    );
    const clientHeight = window.innerHeight || (docEl && docEl.clientHeight) || 0;

    if (scrollHeight > clientHeight && clientHeight > 0) {
      const docPct = Math.min(100, Math.round(((scrollTop + clientHeight) / scrollHeight) * 100));
      if (docPct > sessionMaxScrollPercent) sessionMaxScrollPercent = docPct;
    } else if (storyUnlockedByReading && sessionMaxScrollPercent < 15) {
      sessionMaxScrollPercent = 15;
    }
  } catch (_) {}
}

function flushActiveDurations(nowMs = Date.now()) {
  updateCurrentScrollMetrics();

  const docHidden = typeof document !== "undefined" && document.hidden;
  if (!docHidden) {
    const dtSec = Math.max(0, Math.min(30, (nowMs - lastHeartbeatTickMs) / 1000));
    sessionTotalActiveSec += dtSec;

    if (storyUnlockedByReading) {
      storyStaySec += dtSec;
    } else if (welcomeTypingStarted && !welcomeTypingCompleted) {
      welcomeReadSec += dtSec;
    }
  }
  lastHeartbeatTickMs = nowMs;

  const audio = typeof document !== "undefined" ? document.getElementById("storyAudio") : null;
  const isAudioPlayingNow = Boolean(
    lockScreenUnlocked && audio && !audio.paused && !audio.ended && !docHidden
  );

  if (isAudioPlayingNow) {
    if (lastMusicTickMs !== null) {
      const mDtSec = Math.max(0, Math.min(30, (nowMs - lastMusicTickMs) / 1000));
      musicTotalListenedSec += mDtSec;
      currentTrackListenedSec += mDtSec;
      const activeTitle =
        (STORY_PLAYLIST &&
          STORY_PLAYLIST[currentTrackIndex] &&
          STORY_PLAYLIST[currentTrackIndex].title) ||
        lastListenedTrackTitle ||
        "أغنية غير ممسماة";
      lastListenedTrackTitle = activeTitle;
      const safeKey = activeTitle.replace(/[.#$/[\]]/g, "_");
      trackOriginalTitleMap[safeKey] = activeTitle;
      trackListenSecondsMap[safeKey] = (trackListenSecondsMap[safeKey] || 0) + mDtSec;
    }
    lastMusicTickMs = nowMs;
  } else {
    lastMusicTickMs = null;
  }
}

function checkAndRunHourlyOwnerCleanup(forceNow = false) {
  try {
    const db = getVaultDb();
    if (!db) return;
    const nowMs = Date.now();

    if (!forceNow && nowMs - lastHourlyOwnerCleanupAtMs < HOURLY_OWNER_CLEANUP_MS) {
      return;
    }
    lastHourlyOwnerCleanupAtMs = nowMs;

    Promise.all([
      db.ref(VAULT_DB_PATH).once("value"),
      db.ref(VAULT_OWNER_FINGERPRINTS_PATH).once("value")
    ])
      .then(([actSnap, ownerSnap]) => {
        const actVal = actSnap.val() || {};
        const remoteOwners = ownerSnap.val() || {};
        knownOwnerFingerprintsMap = { ...knownOwnerFingerprintsMap, ...remoteOwners };

        const currentSid = getVaultSessionId();
        const removePromises = [];

        Object.entries(actVal).forEach(([sidKey, item]) => {
          if (!item || typeof item !== "object") return;
          const fp = item.fingerprintKey || buildDeviceFingerprintKey(item.deviceMeta || {});
          const isAhmedSession =
            Boolean(item.isOwnerDevice) || Boolean(fp && knownOwnerFingerprintsMap[fp]);

          if (!isAhmedSession) return;
          const itemTime = Number(item.lastSeenAt || item.sessionStartedAt) || 0;
          const isOlderThanHour = itemTime > 0 && nowMs - itemTime >= HOURLY_OWNER_CLEANUP_MS;

          if (forceNow || (isOlderThanHour && sidKey !== currentSid)) {
            removePromises.push(db.ref(`${VAULT_DB_PATH}/${sidKey}`).remove().catch(() => {}));
          }
        });

        if (removePromises.length > 0) {
          Promise.all(removePromises).catch(() => {});
        }
      })
      .catch(() => {});
  } catch (_) {}
}

function checkAndRunWeeklyVaultCleanup() {
  try {
    const db = getVaultDb();
    if (!db) return;
    const metaRef = db.ref(VAULT_META_PATH);
    const nowMs = Date.now();

    metaRef
      .once("value")
      .then((snap) => {
        const metaVal = snap.val() || {};
        const lastResetAt = Number(metaVal.lastWeeklyResetAt) || 0;

        if (!lastResetAt) {
          metaRef
            .set({
              lastWeeklyResetAt: nowMs,
              lastWeeklyResetLabel: formatCairoTimestamp(new Date(nowMs))
            })
            .catch(() => {});
          return;
        }

        if (nowMs - lastResetAt >= SEVEN_DAYS_MS) {
          db.ref(VAULT_DB_PATH)
            .remove()
            .then(() => {
              metaRef
                .set({
                  lastWeeklyResetAt: nowMs,
                  lastWeeklyResetLabel: formatCairoTimestamp(new Date(nowMs)),
                  autoCleanedAt: nowMs
                })
                .catch(() => {});
            })
            .catch(() => {});
        }
      })
      .catch(() => {});
  } catch (_) {}
}

function resetVaultNowManual() {
  try {
    const db = getVaultDb();
    if (!db) return;
    const nowMs = Date.now();
    Promise.all([
      db.ref(VAULT_DB_PATH).remove(),
      db.ref(VAULT_META_PATH).set({
        lastWeeklyResetAt: nowMs,
        lastWeeklyResetLabel: formatCairoTimestamp(new Date(nowMs)),
        manualResetAt: nowMs
      })
    ])
      .then(() => {
        openSecretVaultWithPin(true);
      })
      .catch(() => {});
  } catch (_) {}
}

function getVaultSessionId() {
  try {
    let sid = sessionStorage.getItem(VAULT_SESSION_KEY);
    if (!sid) {
      sid = "v_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
      sessionStorage.setItem(VAULT_SESSION_KEY, sid);
      sessionStartedAtMs = Date.now();
      sessionStartedLabelStr = formatCairoTimestamp(new Date(sessionStartedAtMs));
      onlineSinceAtMs = sessionStartedAtMs;
      onlineSinceLabelStr = sessionStartedLabelStr;
      lastHeartbeatTickMs = sessionStartedAtMs;
    } else if (!sessionStartedLabelStr) {
      sessionStartedLabelStr = formatCairoTimestamp(new Date(sessionStartedAtMs));
      if (!onlineSinceLabelStr) onlineSinceLabelStr = sessionStartedLabelStr;
    }
    return sid;
  } catch (_) {
    return "v_" + Date.now();
  }
}

function getArabicStepLabel(stepName) {
  const map = {
    unlocked_lock: "فتح القفل",
    wrong_lock_pin: "محاولة رقم سري خاطئة",
    reading_started: "بدء قراءة رسالة الترحيب",
    reading_finished: "إنهاء قراءة رسالة الترحيب",
    skipped_welcome: "تخطي رسالة الترحيب",
    romance_cover_shown: "عرض بطاقة الغلاف",
    entered_story: "دخول الحكاية",
    music_interacted: "التفاعل مع الموسيقى",
    gift_opened: "فتح هدية عيد الميلاد",
    message_sent: "إرسال رسالة محفوظة",
    session_exited: "خروج / قفل الموقع",
    session_returned: "رجوع إلى الموقع",
    heartbeat_sync: "متابعة التواجد والاستماع"
  };
  return map[stepName] || stepName || "-";
}

function ensureFirebaseDisconnectHook(sessionRef, sid) {
  if (!sessionRef || !sid || disconnectHookedSessionId === sid) return;
  disconnectHookedSessionId = sid;
  try {
    sessionRef.onDisconnect().update({
      isOnlineNow: false,
      lastStep: "session_exited",
      lastStepAr: getArabicStepLabel("session_exited")
    });
  } catch (_) {}
}

function logVaultStep(stepName, extraDetail = "", recordTimeline = true, isExitingNow = false) {
  try {
    const db = getVaultDb();
    if (!db) return;
    const sid = getVaultSessionId();
    const nowMs = Date.now();
    flushActiveDurations(nowMs);

    const timeLabel = formatCairoTimestamp(new Date(nowMs));
    const deviceMeta = collectDetailedDeviceFingerprint();
    const prevVisitStr = registerVisitAndGetPrevious(deviceMeta, nowMs, sid);
    const ownerFlag = isOwnerDeviceSaved();
    const knownNigar = isCurrentDeviceKnownNigar(deviceMeta);

    if (stepName === "skipped_welcome") sessionSkipCount += 1;
    else if (stepName === "music_interacted") sessionMusicInteractionsCount += 1;
    else if (stepName === "gift_opened") sessionGiftsOpenedCount += 1;
    else if (stepName === "message_sent") sessionMessagesSentCount += 1;
    else if (stepName === "wrong_lock_pin") sessionWrongLockAttempts += 1;
    else if (stepName === "unlocked_lock") sessionUnlockCount += 1;
    else if (stepName === "entered_story") sessionStoryOpenCount += 1;

    const currentTrackNow =
      (STORY_PLAYLIST && STORY_PLAYLIST[currentTrackIndex] && STORY_PLAYLIST[currentTrackIndex].title) ||
      "";
    if (currentTrackNow) lastListenedTrackTitle = currentTrackNow;

    const stayDurationSec = Math.max(
      Math.round(sessionTotalActiveSec),
      Math.round((nowMs - sessionStartedAtMs) / 1000)
    );

    const roundedTrackMap = {};
    Object.entries(trackListenSecondsMap).forEach(([k, v]) => {
      roundedTrackMap[k] = Math.round(Number(v) || 0);
    });

    const isOnlineNowFlag = !isExitingNow && !(typeof document !== "undefined" && document.hidden);
    if (isOnlineNowFlag && !onlineSinceLabelStr) {
      onlineSinceAtMs = nowMs;
      onlineSinceLabelStr = timeLabel;
    }

    const payload = {
      sessionId: sid,
      isOwnerDevice: ownerFlag,
      fingerprintKey: deviceMeta.fingerprintKey,
      deviceInfo: deviceMeta.summary,
      deviceMeta,
      sessionStartedAt: sessionStartedAtMs,
      sessionStartedLabel: sessionStartedLabelStr || formatCairoTimestamp(new Date(sessionStartedAtMs)),
      previousVisitLabel: prevVisitStr || "",
      onlineSinceAt: onlineSinceAtMs,
      onlineSinceLabel: onlineSinceLabelStr || sessionStartedLabelStr,
      stayDurationSec: Math.min(stayDurationSec, 86400),
      welcomeReadSec: Math.round(welcomeReadSec),
      storyStaySec: Math.round(storyStaySec),
      maxScrollPercent: Math.min(100, Math.max(0, Math.round(sessionMaxScrollPercent))),
      musicListenedSec: Math.round(musicTotalListenedSec),
      currentTrackIndex: (currentTrackIndex || 0) + 1,
      totalPlaylistTracks: (STORY_PLAYLIST && STORY_PLAYLIST.length) || 0,
      lastMusicTrackTitle: lastListenedTrackTitle || "",
      topTrackTitle: computeTopListenedTrackTitle() || "",
      trackListenMap: roundedTrackMap,
      trackTitles: trackOriginalTitleMap,
      trackSwitches: trackSwitchesList,
      completedTracksCount: sessionCompletedTracksCount,
      seekCount: sessionSeekCount,
      muteToggleCount: sessionMuteToggleCount,
      wrongLockAttempts: sessionWrongLockAttempts,
      unlockCount: sessionUnlockCount,
      storyOpenCount: sessionStoryOpenCount,
      returnCount: sessionReturnCount,
      nigarDraftMaxChars: sessionNigarDraftMaxChars,
      skipCount: sessionSkipCount,
      musicInteractionsCount: sessionMusicInteractionsCount,
      giftsOpenedCount: sessionGiftsOpenedCount,
      giftsOpenedList: sessionGiftsOpenedLabels.join("، "),
      messagesSentCount: sessionMessagesSentCount,
      isOnlineNow: isOnlineNowFlag,
      lastSeenAt: nowMs,
      lastSeenLabel: timeLabel
    };

    if (isExitingNow || stepName === "session_exited") {
      payload.exitedAt = nowMs;
      payload.exitedLabel = timeLabel;
      payload.isOnlineNow = false;
    }

    if (stepName !== "heartbeat_sync") {
      payload.lastStep = stepName;
      payload.lastStepAr = getArabicStepLabel(stepName);
    }

    if (knownNigar) {
      payload.isIdentifiedNigar = true;
      payload.identifiedAsNigar = true;
      const savedFpRec = knownNigarFingerprintsMap[deviceMeta.fingerprintKey] || {};
      if (savedFpRec.firstIdentifiedLabel) {
        payload.identifiedByMessageLabel = savedFpRec.firstIdentifiedLabel;
      }
      if (savedFpRec.firstMessagePreview) {
        payload.lastNigarMessagePreview = savedFpRec.firstMessagePreview;
      }
    }

    if (stepName === "unlocked_lock") payload.unlockedLabel = timeLabel;
    else if (stepName === "reading_started") {
      payload.readingStarted = true;
      payload.readingStartedLabel = timeLabel;
    } else if (stepName === "reading_finished") {
      payload.readingFinished = true;
      payload.readingFinishedLabel = timeLabel;
    } else if (stepName === "skipped_welcome") {
      payload.skippedWelcome = true;
      payload.skippedWelcomeLabel = timeLabel;
    } else if (stepName === "entered_story") {
      payload.enteredStory = true;
      payload.enteredStoryLabel = timeLabel;
    } else if (stepName === "music_interacted") {
      payload.musicInteracted = true;
      payload.musicInteractedLabel = timeLabel;
    } else if (stepName === "gift_opened") {
      payload.giftOpened = true;
      payload.giftOpenedLabel = timeLabel;
    } else if (stepName === "message_sent") {
      payload.messageSent = true;
      payload.messageSentLabel = timeLabel;
    }

    const sessionRef = db.ref(`${VAULT_DB_PATH}/${sid}`);
    ensureFirebaseDisconnectHook(sessionRef, sid);
    sessionRef.update(payload).catch(() => {});

    if (recordTimeline && stepName !== "heartbeat_sync") {
      sessionRef
        .child("timeline")
        .push({
          step: stepName,
          label: getArabicStepLabel(stepName),
          detail: extraDetail || "",
          at: nowMs,
          timeLabel
        })
        .catch(() => {});
    }
  } catch (_) {}
}

function recordSessionLeaveOnce() {
  if (exitLoggedForCurrentLeave) return;
  exitLoggedForCurrentLeave = true;
  flushActiveDurations(Date.now());
  logVaultStep("session_exited", "قفل/مغادرة الموقع", true, true);
}

function startSessionMonitorHeartbeat() {
  setInterval(() => {
    checkAndRunHourlyOwnerCleanup(false);
    if (typeof document !== "undefined" && document.hidden) return;
    flushActiveDurations(Date.now());
    const sid = getVaultSessionId();
    if (!sid) return;
    const hasMeaningfulActivity =
      sessionTotalActiveSec >= 4 ||
      musicTotalListenedSec >= 1 ||
      sessionSkipCount > 0 ||
      sessionMusicInteractionsCount > 0 ||
      sessionGiftsOpenedCount > 0 ||
      sessionMessagesSentCount > 0 ||
      sessionSeekCount > 0 ||
      sessionMuteToggleCount > 0 ||
      sessionWrongLockAttempts > 0 ||
      sessionNigarDraftMaxChars > 0;
    if (hasMeaningfulActivity) {
      logVaultStep("heartbeat_sync", "", false, false);
    }
  }, HEARTBEAT_INTERVAL_MS);
}

function initDaysSecretVaultTrigger() {
  const daysEl = document.getElementById("days");
  if (!daysEl || daysEl.dataset.vaultTriggerBound === "1") return;
  daysEl.dataset.vaultTriggerBound = "1";

  daysEl.style.cursor = "pointer";
  daysEl.style.userSelect = "none";
  daysEl.title = "";

  const handleDaysTap = (e) => {
    e.preventDefault();
    e.stopPropagation();

    daysTapCount += 1;
    if (daysTapTimer) clearTimeout(daysTapTimer);
    daysTapTimer = setTimeout(() => {
      daysTapCount = 0;
    }, 1800);

    if (daysTapCount >= DAYS_VAULT_REQUIRED_TAPS) {
      daysTapCount = 0;
      if (daysTapTimer) {
        clearTimeout(daysTapTimer);
        daysTapTimer = null;
      }
      openSecretVaultWithPin();
    }
  };

  daysEl.addEventListener("click", handleDaysTap);
}

function openSecretVaultWithPin(forceRefresh = false) {
  if (!forceRefresh) {
    const pin = window.prompt("أدخل الرقم السري الخاص بأحمد:");
    if (pin === null) return;
    if (String(pin).trim() !== SECRET_VAULT_PIN) {
      window.alert("الرقم السري غير صحيح.");
      return;
    }
  }
  renderSecretVaultModal();
}

function classifyVaultRowActor(row) {
  const fp = (row && row.fingerprintKey) || buildDeviceFingerprintKey((row && row.deviceMeta) || {});
  const isOwnerByFlag = Boolean(row && row.isOwnerDevice);
  const isOwnerByFp = Boolean(fp && knownOwnerFingerprintsMap && knownOwnerFingerprintsMap[fp]);
  if (isOwnerByFlag || isOwnerByFp) return "owner";

  const isNigarByFlag = Boolean(row && (row.isIdentifiedNigar || row.identifiedAsNigar));
  const isNigarByFp = Boolean(fp && knownNigarFingerprintsMap && knownNigarFingerprintsMap[fp]);
  if (isNigarByFlag || isNigarByFp) return "nigar";

  return "unknown";
}

function buildVaultActorBadge(row) {
  const actor = classifyVaultRowActor(row);
  if (actor === "owner") {
    return `<span style="background:#5c4318;color:#ffe6a3;border:1px solid #d4a04a;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;">أحمد (جهازك)</span>`;
  }
  if (actor === "nigar") {
    return `<span style="background:#6d1834;color:#ffd6e2;border:1px solid #ff85a1;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;">نوجا (مؤكد)</span>`;
  }
  return `<span style="background:#3a2730;color:#e6cfd6;border:1px solid #8c6d78;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;">غير محدد</span>`;
}

function renderSecretVaultModal() {
  let modal = document.getElementById("ahmedSecretVaultModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "ahmedSecretVaultModal";
    modal.style.position = "fixed";
    modal.style.inset = "0";
    modal.style.zIndex = "20000";
    modal.style.background = "rgba(10, 2, 6, 0.9)";
    modal.style.display = "flex";
    modal.style.alignItems = "center";
    modal.style.justifyContent = "center";
    modal.style.padding = "14px";
    modal.style.direction = "rtl";
    document.body.appendChild(modal);
  }

  modal.style.display = "flex";
  modal.innerHTML = `
    <div style="width:100%;max-width:560px;max-height:88vh;overflow-y:auto;background:#240a14;border:1.5px solid #e5bb78;border-radius:20px;padding:18px;color:#fce8e8;font-family:'Cairo',sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.75);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px;">
        <h3 style="margin:0;color:#f5d6b0;font-size:17px;">لوحة متابعة أحمد الخاصة</h3>
        <button type="button" id="closeSecretVaultBtn" style="background:#641329;color:#fff0df;border:1px solid #e5bb78;border-radius:12px;padding:5px 12px;cursor:pointer;font-family:inherit;font-weight:700;">إغلاق</button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px;font-size:12px;">
        <button type="button" id="toggleOwnerDeviceBtn" style="background:#3a1220;color:#f5d6b0;border:1px solid #c49a62;border-radius:10px;padding:6px 10px;cursor:pointer;font-family:inherit;font-weight:700;"></button>
        <button type="button" id="toggleOnlyNigarVaultBtn" style="background:#3a1220;color:#ffd6e2;border:1px solid #ff85a1;border-radius:10px;padding:6px 10px;cursor:pointer;font-family:inherit;font-weight:700;"></button>
        <button type="button" id="toggleHideUnassignedVaultBtn" style="background:#3a1220;color:#fce8e8;border:1px solid #96683e;border-radius:10px;padding:6px 10px;cursor:pointer;font-family:inherit;font-weight:700;"></button>
        <button type="button" id="cleanOwnerNowBtn" style="background:#4a2f10;color:#ffe6a3;border:1px solid #e5bb78;border-radius:10px;padding:6px 10px;cursor:pointer;font-family:inherit;font-weight:700;">تنظيف جلساتي الآن</button>
        <button type="button" id="resetVaultNowBtn" style="background:#5c1124;color:#ffd6e2;border:1px solid #ff6b8b;border-radius:10px;padding:6px 10px;cursor:pointer;font-family:inherit;font-weight:700;">تصفير السجل الآن</button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px;padding:8px 10px;background:#1a060e;border:1px solid #6e4628;border-radius:12px;font-size:12px;">
        <label style="color:#f5d6b0;font-weight:700;">معامل ضبط الوقت:</label>
        <input id="vaultTimeScaleInput" type="number" step="0.05" min="0.05" max="5" value="${vaultTimeScale}" style="width:74px;background:#2b0c16;color:#fff;border:1px solid #c49a62;border-radius:8px;padding:4px 6px;font-family:inherit;" />
        <label style="color:#f5d6b0;font-weight:700;">سقف الثواني:</label>
        <input id="vaultMaxCapInput" type="number" step="1" min="3" max="3600" value="${vaultMaxSecCap}" style="width:74px;background:#2b0c16;color:#fff;border:1px solid #c49a62;border-radius:8px;padding:4px 6px;font-family:inherit;" />
        <button type="button" id="saveVaultScaleBtn" style="background:#7a1c34;color:#fff0df;border:1px solid #e5bb78;border-radius:8px;padding:4px 10px;cursor:pointer;font-family:inherit;font-weight:700;">تطبيق</button>
      </div>
      <div id="secretVaultBody" style="font-size:13px;line-height:1.8;">جاري تحميل السجل...</div>
    </div>
  `;

  document.getElementById("closeSecretVaultBtn").onclick = () => {
    modal.style.display = "none";
  };

  const syncToggleLabels = () => {
    const ownerBtn = document.getElementById("toggleOwnerDeviceBtn");
    if (ownerBtn) {
      ownerBtn.innerText = isOwnerDeviceSaved()
        ? "جهازي محفوظ كـ (أحمد) — إلغاء"
        : "اعتبر هذا الجهاز (أحمد)";
    }
    const onlyNigarBtn = document.getElementById("toggleOnlyNigarVaultBtn");
    if (onlyNigarBtn) {
      onlyNigarBtn.innerText = onlyShowNigarInVault
        ? "الوضع: نوجا فقط (إظهار الكل)"
        : "عرض نوجا فقط";
    }
    const hideBtn = document.getElementById("toggleHideUnassignedVaultBtn");
    if (hideBtn) {
      hideBtn.innerText = hideUnassignedInVault
        ? "إخفاء غير المحددين: مفعل"
        : "إخفاء غير المحددين: معطل";
    }
  };
  syncToggleLabels();

  document.getElementById("toggleOwnerDeviceBtn").onclick = () => {
    setOwnerDeviceSaved(!isOwnerDeviceSaved());
    syncToggleLabels();
    renderSecretVaultModal();
  };

  document.getElementById("toggleOnlyNigarVaultBtn").onclick = () => {
    onlyShowNigarInVault = !onlyShowNigarInVault;
    syncToggleLabels();
    renderSecretVaultModal();
  };

  document.getElementById("toggleHideUnassignedVaultBtn").onclick = () => {
    hideUnassignedInVault = !hideUnassignedInVault;
    syncToggleLabels();
    renderSecretVaultModal();
  };

  document.getElementById("cleanOwnerNowBtn").onclick = () => {
    checkAndRunHourlyOwnerCleanup(true);
    setTimeout(() => renderSecretVaultModal(), 500);
  };

  document.getElementById("resetVaultNowBtn").onclick = () => {
    if (window.confirm("تأكيد تصفير سجل المتابعة بالكامل الآن؟")) resetVaultNowManual();
  };

  document.getElementById("saveVaultScaleBtn").onclick = () => {
    const scaleInput = document.getElementById("vaultTimeScaleInput");
    const capInput = document.getElementById("vaultMaxCapInput");
    saveVaultTimeScale(scaleInput ? scaleInput.value : DEFAULT_VAULT_TIME_SCALE);
    saveVaultMaxSecCap(capInput ? capInput.value : DEFAULT_VAULT_MAX_SEC_CAP);
    renderSecretVaultModal();
  };

  const bodyEl = document.getElementById("secretVaultBody");
  const db = getVaultDb();
  if (!db) {
    bodyEl.innerText = "قاعدة البيانات غير متاحة حالياً.";
    return;
  }

  Promise.all([
    db.ref(VAULT_DB_PATH).once("value"),
    db.ref(VAULT_NIGAR_DEVICES_PATH).once("value"),
    db.ref(VAULT_OWNER_FINGERPRINTS_PATH).once("value")
  ])
    .then(([snap, nigarSnap, ownerSnap]) => {
      knownNigarFingerprintsMap = { ...knownNigarFingerprintsMap, ...(nigarSnap.val() || {}) };
      saveLocalNigarFpCache(knownNigarFingerprintsMap);
      knownOwnerFingerprintsMap = ownerSnap.val() || {};

      const raw = snap.val() || {};
      const allRows = Object.entries(raw).map(([id, v]) => ({ id, ...(v || {}) }));
      allRows.sort((a, b) => (b.lastSeenAt || 0) - (a.lastSeenAt || 0));

      const rows = allRows.filter((row) => {
        const actor = classifyVaultRowActor(row);
        if (actor === "owner") return false;
        if (onlyShowNigarInVault) return actor === "nigar";
        if (hideUnassignedInVault && actor === "unknown") return false;
        return true;
      });

      if (!rows.length) {
        bodyEl.innerHTML = `<div style="padding:14px;background:#1a060e;border-radius:12px;color:#e7c9cb;">لا توجد جلسات مطابقة للفلتر الحالي (الإجمالي المسجل: ${allRows.length}).</div>`;
        return;
      }

      bodyEl.innerHTML = rows
        .map((row, idx) => {
          const prevRow = rows[idx + 1] || null;
          const actor = classifyVaultRowActor(row);
          const fp = row.fingerprintKey || buildDeviceFingerprintKey(row.deviceMeta || {});
          const dm = row.deviceMeta || {};

          const rawStaySec = Number(row.stayDurationSec) || 0;
          const rawWelcomeSec = Number(row.welcomeReadSec) || 0;
          const rawStorySec = Number(row.storyStaySec) || 0;
          const rawMusicSec = Number(row.musicListenedSec) || 0;

          const stayText = `${formatAdjustedDuration(rawStaySec)} (فعلي: ${formatDurationHumanArabic(rawStaySec)})`;
          const welcomeText = `${formatAdjustedDuration(rawWelcomeSec)} (فعلي: ${formatDurationHumanArabic(rawWelcomeSec)})`;
          const storyText = `${formatAdjustedDuration(rawStorySec)} (فعلي: ${formatDurationHumanArabic(rawStorySec)})`;
          const musicText = `${formatAdjustedDuration(rawMusicSec)} (فعلي: ${formatDurationHumanArabic(rawMusicSec)})`;

          const startLabel = normalizeTimestampDisplay(row.sessionStartedLabel || "-");
          const prevVisitLabel = normalizeTimestampDisplay(row.previousVisitLabel || "");
          const lastSeenLabel = normalizeTimestampDisplay(row.lastSeenLabel || "-");
          const exitLabel = normalizeTimestampDisplay(row.exitedLabel || "");
          const isOnline = Boolean(row.isOnlineNow);

          const statusBadge = isOnline
            ? `<span style="background:#165b33;color:#c9ffd9;border:1px solid #4ade80;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;">متصل الآن</span>`
            : `<span style="background:#4a1926;color:#f5c2cf;border:1px solid #b84a66;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;">مغادر</span>`;

          const topTracksStr = buildTopTracksSummaryText(row);
          const switchesArr = Array.isArray(row.trackSwitches) ? row.trackSwitches : [];
          const lastSwitch = switchesArr.length ? switchesArr[switchesArr.length - 1] : null;

          const deltaLines = [];
          if (prevRow) {
            const dStay = normalizeVaultDurationSec(rawStaySec) - normalizeVaultDurationSec(prevRow.stayDurationSec || 0);
            const dMusic = normalizeVaultDurationSec(rawMusicSec) - normalizeVaultDurationSec(prevRow.musicListenedSec || 0);
            const dScroll = (Number(row.maxScrollPercent) || 0) - (Number(prevRow.maxScrollPercent) || 0);
            const dMsgs = (Number(row.messagesSentCount) || 0) - (Number(prevRow.messagesSentCount) || 0);
            const dGifts = (Number(row.giftsOpenedCount) || 0) - (Number(prevRow.giftsOpenedCount) || 0);
            deltaLines.push(
              `مقارنة بالسابقة: البقاء ${formatSignedDeltaDurationArabic(dStay)} • الاستماع ${formatSignedDeltaDurationArabic(dMusic)} • التمرير ${formatSignedDeltaNumber(dScroll, "%")} • الهدايا ${formatSignedDeltaNumber(dGifts)} • الرسائل ${formatSignedDeltaNumber(dMsgs)}`
            );
          }

          const tl = row.timeline && typeof row.timeline === "object"
            ? Object.values(row.timeline).sort((a, b) => (a.at || 0) - (b.at || 0))
            : [];
          const tlHtml = tl.length
            ? `<div style="margin-top:8px;padding-top:8px;border-top:1px dashed #6e4628;font-size:12px;color:#f5d6b0;">${tl
                .slice(-8)
                .map(
                  (ev) =>
                    `<div>• ${escapeHtml(ev.label || ev.step || "")}${
                      ev.detail ? ` — ${escapeHtml(ev.detail)}` : ""
                    } <span style="color:#cfa9ac;">(${escapeHtml(normalizeTimestampDisplay(ev.timeLabel || ""))})</span></div>`
                )
                .join("")}</div>`
            : "";

          const pinBtnHtml =
            actor !== "nigar" && fp
              ? `<button type="button" class="pin-nigar-btn" data-fp="${escapeHtml(fp)}" data-summary="${escapeHtml(row.deviceInfo || "")}" style="background:#6d1834;color:#ffd6e2;border:1px solid #ff85a1;border-radius:8px;padding:3px 8px;cursor:pointer;font-family:inherit;font-size:11px;font-weight:700;">تثبيت كـ نوجا</button>`
              : "";

          return `
            <div style="background:#19060d;border:1px solid #7a4c2d;border-radius:14px;padding:12px;margin-bottom:10px;">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
                <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                  ${buildVaultActorBadge(row)}
                  ${statusBadge}
                  <span style="color:#f5d6b0;font-weight:700;">${escapeHtml(row.lastStepAr || row.lastStep || "-")}</span>
                </div>
                ${pinBtnHtml}
              </div>
              <div style="font-size:12px;color:#e7c9cb;">الجهاز: ${escapeHtml(row.deviceInfo || "-")}</div>
              <div style="font-size:12px;color:#cfa9ac;">النظام/المتصفح: ${escapeHtml(dm.os || "-")} • ${escapeHtml(dm.browser || "-")} • الشبكة: ${escapeHtml(dm.networkType || "-")} • الاتجاه: ${escapeHtml(dm.orientation || "-")}</div>
              <div style="font-size:12px;color:#f5d6b0;margin-top:4px;">الدخول: ${escapeHtml(startLabel)} ${prevVisitLabel ? `• زيارة سابقة: ${escapeHtml(prevVisitLabel)}` : ""}</div>
              <div style="font-size:12px;color:#cfa9ac;">آخر نشاط: ${escapeHtml(lastSeenLabel)} ${exitLabel ? `• الخروج: ${escapeHtml(exitLabel)}` : ""}</div>
              <div style="font-size:12px;color:#ffe6a3;margin-top:4px;">البقاء: ${escapeHtml(stayText)} • الترحيب: ${escapeHtml(welcomeText)} • الحكاية: ${escapeHtml(storyText)}</div>
              <div style="font-size:12px;color:#ffd6e2;">الاستماع: ${escapeHtml(musicText)} • أقصى تمرير: ${Number(row.maxScrollPercent) || 0}% • أغاني مكتملة: ${Number(row.completedTracksCount) || 0}</div>
              <div style="font-size:12px;color:#e7c9cb;">أغنية حالية/أخيرة: ${escapeHtml(row.lastMusicTrackTitle || "-")} • الأكثر استماعاً: ${escapeHtml(row.topTrackTitle || "-")}</div>
              ${topTracksStr ? `<div style="font-size:11.5px;color:#f5d6b0;">تفصيل الأغاني: ${escapeHtml(topTracksStr)}</div>` : ""}
              ${lastSwitch ? `<div style="font-size:11.5px;color:#cfa9ac;">آخر تبديل: من #${lastSwitch.fromIndex} (${lastSwitch.listenedSec}ث) -> #${lastSwitch.toIndex} [${escapeHtml(lastSwitch.reason || "")}]</div>` : ""}
              <div style="font-size:12px;color:#e7c9cb;">التخطي: ${Number(row.skipCount) || 0} • تفاعل موسيقى: ${Number(row.musicInteractionsCount) || 0} • تقديم/إرجاع: ${Number(row.seekCount) || 0} • كتم: ${Number(row.muteToggleCount) || 0}</div>
              <div style="font-size:12px;color:#e7c9cb;">هدايا: ${Number(row.giftsOpenedCount) || 0} (${escapeHtml(row.giftsOpenedList || "-")}) • رسائل: ${Number(row.messagesSentCount) || 0} • أقصى مسودة: ${Number(row.nigarDraftMaxChars) || 0} حرف • أخطاء قفل: ${Number(row.wrongLockAttempts) || 0}</div>
              ${row.lastNigarMessagePreview ? `<div style="font-size:12px;color:#ffd6e2;">آخر رسالة نوجا: "${escapeHtml(row.lastNigarMessagePreview)}"</div>` : ""}
              ${deltaLines.length ? `<div style="font-size:11.5px;color:#93e5b6;margin-top:4px;">${escapeHtml(deltaLines.join(" | "))}</div>` : ""}
              ${tlHtml}
            </div>
          `;
        })
        .join("");

      bodyEl.querySelectorAll(".pin-nigar-btn").forEach((btn) => {
        btn.onclick = () => {
          const fpVal = btn.getAttribute("data-fp") || "";
          const sumVal = btn.getAttribute("data-summary") || "";
          pinDeviceAsNigar(fpVal, sumVal, "vault_manual_pin");
          renderSecretVaultModal();
        };
      });
    })
    .catch(() => {
      bodyEl.innerText = "تعذر تحميل السجل الآن.";
    });
}
function clearAutoAdvanceTimers() {
  if (autoAdvanceTimerId) {
    clearTimeout(autoAdvanceTimerId);
    autoAdvanceTimerId = null;
  }
  if (autoAdvanceWatchdogId) {
    clearTimeout(autoAdvanceWatchdogId);
    autoAdvanceWatchdogId = null;
  }
}

function preloadNextTrack(fromIndex) {
  try {
    if (!lockScreenUnlocked || isNigarDayTrackActive || !STORY_PLAYLIST.length) return;
    const total = STORY_PLAYLIST.length;
    const nextIdx = (fromIndex + 1) % total;
    const nextTrack = STORY_PLAYLIST[nextIdx];
    if (!nextTrack || !nextTrack.src) return;

    if (!preloadAudioEl && typeof Audio !== "undefined") {
      preloadAudioEl = new Audio();
      preloadAudioEl.preload = "none";
    }
    if (preloadAudioEl && preloadAudioEl.src !== nextTrack.src) {
      preloadAudioEl.src = nextTrack.src;
    }
  } catch (_) {}
}

function getFirstTrackIndex() {
  return 0;
}

function loadSavedVolumePreference() {
  try {
    const raw = localStorage.getItem(VOLUME_STORAGE_KEY);
    if (raw !== null) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) return parsed;
    }
  } catch (_) {}
  return DEFAULT_SWEET_VOLUME;
}

function saveVolumePreference(vol) {
  try {
    localStorage.setItem(VOLUME_STORAGE_KEY, String(vol));
  } catch (_) {}
}

function applySweetVolume(audioEl, targetVol) {
  if (!audioEl) return;
  const numeric = Number(targetVol);
  const clamped = Number.isFinite(numeric) ? Math.max(0, Math.min(1, numeric)) : DEFAULT_SWEET_VOLUME;
  audioEl.volume = clamped;
  audioEl.muted = clamped === 0;
  if (clamped > 0) lastSavedVolume = clamped;
  saveVolumePreference(clamped);
  updateVolumeUI();
}

function syncMusicPlaylistForDay(shouldAutoPlay = false, resetToFirst = false) {
  const cairo = getCairoParts(new Date());
  const nextActive = isNigarsSpecialDay(cairo);
  const modeChanged = nextActive !== isNigarDayTrackActive;
  isNigarDayTrackActive = nextActive;

  STORY_PLAYLIST = isNigarDayTrackActive ? [NIGAR_DAY_TRACK] : [...REGULAR_STORY_PLAYLIST];
  if (!STORY_PLAYLIST.length) STORY_PLAYLIST = [...REGULAR_STORY_PLAYLIST];

  const startIndex = getFirstTrackIndex();
  if (modeChanged || resetToFirst) {
    const audio = document.getElementById("storyAudio");
    const wasPlaying = lockScreenUnlocked && audio ? !audio.paused : false;
    loadTrack(startIndex, Boolean(lockScreenUnlocked && (shouldAutoPlay || wasPlaying)), "تحديث القائمة");
  } else {
    if (currentTrackIndex < 0 || currentTrackIndex >= STORY_PLAYLIST.length) currentTrackIndex = 0;
    setText("trackCounter", `أغنية ${currentTrackIndex + 1} من ${STORY_PLAYLIST.length}`);
  }
}

function setPlayerStatus(text) {
  const el = document.getElementById("playerStatusText");
  if (el) el.innerText = text || "";
}

function formatAudioTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${padZero(mins)}:${padZero(secs)}`;
}

function updatePlayPauseButton() {
  const audio = document.getElementById("storyAudio");
  const btn = document.getElementById("playPauseBtn");
  const newBtn = document.getElementById("newPlayBtn");

  const isPlaying = lockScreenUnlocked && audio && !audio.paused;

  if (btn) btn.innerText = isPlaying ? "⏸ إيقاف" : "▶ تشغيل";
  if (newBtn) newBtn.innerText = isPlaying ? "⏸" : "▶";
}

function updateVolumeUI() {
  const audio = document.getElementById("storyAudio");
  const volBar = document.getElementById("playerVolumeBar");
  const volPercent = document.getElementById("volumePercent");
  const muteBtn = document.getElementById("muteBtn");
  if (!audio) return;

  const effectiveVol = audio.muted ? 0 : audio.volume;
  const pct = Math.round(effectiveVol * 100);

  if (volBar) volBar.value = String(effectiveVol);
  if (volPercent) volPercent.innerText = `${pct}%`;
  if (muteBtn) {
    if (audio.muted || audio.volume === 0) muteBtn.innerText = "🔇";
    else if (audio.volume < 0.45) muteBtn.innerText = "🔉";
    else muteBtn.innerText = "🔊";
  }
}

function loadTrack(index, shouldAutoPlay = false, switchReason = "اختيار") {
  clearAutoAdvanceTimers();
  flushActiveDurations(Date.now());
  const audio = document.getElementById("storyAudio");
  if (!audio || !STORY_PLAYLIST.length) return;

  const allowAutoPlay = Boolean(lockScreenUnlocked && shouldAutoPlay);
  const myToken = ++trackLoadToken;
  const total = STORY_PLAYLIST.length;
  const prevIdx = currentTrackIndex;
  const hadPreviousTrack = Boolean(audio.src || lastListenedTrackTitle);
  const listenedBeforeThisSwitch = Math.round(currentTrackListenedSec);

  const nextIdx = ((index % total) + total) % total;
  currentTrackIndex = nextIdx;
  const track = STORY_PLAYLIST[currentTrackIndex];
  if (!track || !track.src) return;

  if (hadPreviousTrack && prevIdx !== nextIdx) {
    recordTrackSwitchEvent(prevIdx, nextIdx, switchReason, listenedBeforeThisSwitch);
  } else {
    currentTrackListenedSec = 0;
  }

  if (allowAutoPlay && track.title) {
    lastListenedTrackTitle = track.title;
  }

  setText("trackCounter", `أغنية ${currentTrackIndex + 1} من ${total}`);
  setText("currentTrackTitle", track.title || "");
  setText("playerCurrentTime", "00:00");
  setText("playerDuration", "00:00");
  setPlayerStatus(allowAutoPlay ? "جاري تجهيز الأغنية..." : "");

  const seekBar = document.getElementById("playerSeekBar");
  if (seekBar) seekBar.value = "0";

  if (allowAutoPlay) userPausedManually = false;

  const sameSrc = audio.src === track.src;

  if (!allowAutoPlay) {
    try {
      audio.pause();
    } catch (_) {}
    updatePlayPauseButton();
    return;
  }

  audio.preload = "auto";
  if (!sameSrc) {
    try {
      audio.pause();
    } catch (_) {}
    audio.src = track.src;
    audio.load();
  } else {
    try {
      audio.currentTime = 0;
    } catch (_) {}
  }

  preloadNextTrack(currentTrackIndex);

  const attemptPlay = () => {
    if (!lockScreenUnlocked || myToken !== trackLoadToken) return;
    playCurrentTrack(true);
  };

  if (audio.readyState >= 2 && sameSrc) {
    attemptPlay();
  } else {
    const onReady = () => {
      audio.removeEventListener("canplay", onReady);
      audio.removeEventListener("loadeddata", onReady);
      attemptPlay();
    };
    audio.addEventListener("canplay", onReady, { once: true });
    audio.addEventListener("loadeddata", onReady, { once: true });

    autoAdvanceWatchdogId = setTimeout(() => {
      audio.removeEventListener("canplay", onReady);
      audio.removeEventListener("loadeddata", onReady);
      if (!lockScreenUnlocked || myToken !== trackLoadToken) return;
      if (audio.paused && !userPausedManually) attemptPlay();
    }, 1800);
  }
}

function playCurrentTrack(isAutoTrigger = false) {
  if (!lockScreenUnlocked) {
    hardStopAudioBeforeUnlock();
    return;
  }

  const audio = document.getElementById("storyAudio");
  if (!audio) return;

  if (!audio.src) {
    const track = STORY_PLAYLIST[currentTrackIndex];
    if (!track || !track.src) return;
    audio.preload = "auto";
    audio.src = track.src;
    audio.load();
  }

  userPausedManually = false;
  const targetVol = lastSavedVolume > 0 ? lastSavedVolume : DEFAULT_SWEET_VOLUME;
  applySweetVolume(audio, targetVol);

  const playPromise = audio.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise
      .then(() => {
        clearAutoAdvanceTimers();
        setPlayerStatus("");
        updatePlayPauseButton();
        const titleNow =
          (STORY_PLAYLIST[currentTrackIndex] && STORY_PLAYLIST[currentTrackIndex].title) || "";
        if (titleNow) lastListenedTrackTitle = titleNow;
        lastMusicTickMs = Date.now();
        preloadNextTrack(currentTrackIndex);
        logVaultStep("heartbeat_sync", "", false);
      })
      .catch(() => {
        updatePlayPauseButton();
        if (isAutoTrigger) setPlayerStatus("اضغطي على ▶ تشغيل لبدء الموسيقى ❤️");
      });
  } else {
    updatePlayPauseButton();
  }
}

function togglePlayPause() {
  if (!lockScreenUnlocked) {
    hardStopAudioBeforeUnlock();
    return;
  }

  const audio = document.getElementById("storyAudio");
  if (!audio) return;

  if (!audio.src) {
    loadTrack(currentTrackIndex, true, "تشغيل أولي");
    return;
  }

  if (audio.paused) {
    playCurrentTrack(false);
    logVaultStep("music_interacted", `تشغيل #${currentTrackIndex + 1}: ${STORY_PLAYLIST[currentTrackIndex]?.title || ""}`);
  } else {
    clearAutoAdvanceTimers();
    flushActiveDurations(Date.now());
    userPausedManually = true;
    audio.pause();
    updatePlayPauseButton();
    logVaultStep("music_interacted", `إيقاف #${currentTrackIndex + 1}: ${STORY_PLAYLIST[currentTrackIndex]?.title || ""}`);
  }
}

function nextTrack() {
  if (!lockScreenUnlocked) return;
  clearAutoAdvanceTimers();
  flushActiveDurations(Date.now());
  const audio = document.getElementById("storyAudio");
  const keepPlaying = audio ? !audio.paused || !userPausedManually : true;
  loadTrack(currentTrackIndex + 1, keepPlaying, "التالي");
}

function prevTrack() {
  if (!lockScreenUnlocked) return;
  clearAutoAdvanceTimers();
  flushActiveDurations(Date.now());
  const audio = document.getElementById("storyAudio");
  const keepPlaying = audio ? !audio.paused || !userPausedManually : true;
  loadTrack(currentTrackIndex - 1, keepPlaying, "السابق");
}

function toggleMute() {
  const audio = document.getElementById("storyAudio");
  if (!audio) return;

  sessionMuteToggleCount += 1;
  if (!audio.muted && audio.volume > 0) {
    lastSavedVolume = audio.volume;
    audio.muted = true;
    updateVolumeUI();
    logVaultStep("music_interacted", "كتم الصوت");
  } else {
    const restoreVol = lastSavedVolume > 0 ? lastSavedVolume : DEFAULT_SWEET_VOLUME;
    applySweetVolume(audio, restoreVol);
    logVaultStep("music_interacted", "فك كتم الصوت");
  }
}

function initMusicPlayer() {
  const audio = document.getElementById("storyAudio");
  if (!audio) return;

  // ====== بناء تصميم المشغل الجديد تلقائياً ======
  const section = document.getElementById("storyMusicPlayer");
  if (section && section.dataset.newPlayerBuilt !== "1") {
    section.dataset.newPlayerBuilt = "1";

    // 1) إخفاء العناصر القديمة أولاً (قبل أي إضافة)
    const oldInfo = section.querySelector(".player-track-info");
    if (oldInfo) oldInfo.style.display = "none";
    const oldControls = section.querySelector(".player-controls");
    if (oldControls) oldControls.style.display = "none";
    const oldVolume = section.querySelector(".player-volume-row");
    if (oldVolume) oldVolume.style.display = "none";
    const oldSeek = section.querySelector(".player-seek");
    const oldTimeRow = section.querySelector(".player-time-row");
    if (oldSeek) oldSeek.style.display = "none";
    if (oldTimeRow) oldTimeRow.style.display = "none";

    // 2) صورة الألبوم المربعة (تم تبديلها لصورة القلب)
    const album = document.createElement("div");
    album.className = "new-player-album";
    album.style.cssText =
      "width:min(220px,68vw);height:min(220px,68vw);margin:12px auto 14px;" +
      "border-radius:14px;background:url('https://i.postimg.cc/MZFgSzPM/file-000000005948921094dc9a13b612d32b.png') center/cover no-repeat;" +
      "box-shadow:0 10px 24px rgba(0,0,0,0.55);";
    section.appendChild(album);

    // 3) اسم الأغنية
    const title = document.getElementById("currentTrackTitle");
    if (title) {
      title.className = "new-player-title";
      title.style.cssText =
        "display:block;margin:0 auto 4px;color:#fff8f0;font-size:20px;" +
        "font-weight:800;text-align:center;line-height:1.4;";
      section.appendChild(title);
    }

    // 4) عدّاد الأغاني (أغنية X من Y)
    const counter = document.getElementById("trackCounter");
    if (counter) {
      counter.className = "new-player-counter";
      counter.style.cssText =
        "display:block;margin:4px auto 10px;color:#ffd1dc;font-size:12px;" +
        "font-weight:700;text-align:center;letter-spacing:0.5px;";
      section.appendChild(counter);
    }

    // 5) شريط التقدم + صف الوقت
    const seekBar = document.getElementById("playerSeekBar");
    const timeRow = document.querySelector(".player-time-row");
    if (seekBar && timeRow) {
      seekBar.style.display = "block";
      seekBar.style.cssText =
        "display:block;height:3px;margin:6px 0 4px;accent-color:#ffffff;width:100%;";
      timeRow.style.display = "flex";
      timeRow.style.cssText =
        "display:flex;justify-content:space-between;color:#d8c4a8;" +
        "font-size:11.5px;margin-bottom:16px;";
      section.appendChild(seekBar);
      section.appendChild(timeRow);
    }

    // 6) الأزرار الجديدة (⏮ ▶/⏸ ⏭)
    const controls = document.createElement("div");
    controls.className = "new-player-controls";
    controls.style.cssText =
      "direction:ltr;display:flex;align-items:center;justify-content:center;gap:18px;margin:6px 0 12px;";
    controls.innerHTML =
      '<button type="button" id="newPrevBtn" aria-label="السابق" ' +
      'style="width:40px;height:40px;border:none;background:transparent;color:#fff8f0;font-size:20px;cursor:pointer;">⏮</button>' +
      '<button type="button" id="newPlayBtn" aria-label="تشغيل" ' +
      'style="width:62px;height:62px;border-radius:50%;border:2px solid #ffffff;background:rgba(255,255,255,0.08);color:#fff8f0;font-size:26px;cursor:pointer;">▶</button>' +
      '<button type="button" id="newNextBtn" aria-label="التالي" ' +
      'style="width:40px;height:40px;border:none;background:transparent;color:#fff8f0;font-size:20px;cursor:pointer;">⏭</button>';
    section.appendChild(controls);

    // 7) ربط الأزرار الجديدة بنفس الدوال
    const newPrev = controls.querySelector("#newPrevBtn");
    const newPlay = controls.querySelector("#newPlayBtn");
    const newNext = controls.querySelector("#newNextBtn");
    newPrev.addEventListener("click", () => { if (typeof prevTrack === "function") prevTrack(); });
    newNext.addEventListener("click", () => { if (typeof nextTrack === "function") nextTrack(); });
    newPlay.addEventListener("click", () => { if (typeof togglePlayPause === "function") togglePlayPause(); });
  }

  const seekBar = document.getElementById("playerSeekBar");
  const volBar = document.getElementById("playerVolumeBar");

  lastSavedVolume = loadSavedVolumePreference();
  audio.preload = "none";
  audio.volume = lastSavedVolume;
  audio.muted = lastSavedVolume === 0;
  try {
    audio.pause();
  } catch (_) {}
  updateVolumeUI();

  const cairo = getCairoParts(new Date());
  const specialDay = isNigarsSpecialDay(cairo);
  isNigarDayTrackActive = specialDay;
  STORY_PLAYLIST = specialDay ? [NIGAR_DAY_TRACK] : [...REGULAR_STORY_PLAYLIST];
  const initialIndex = getFirstTrackIndex();
  currentTrackIndex = initialIndex;
  setText("trackCounter", `أغنية ${initialIndex + 1} من ${STORY_PLAYLIST.length}`);
  setText("currentTrackTitle", STORY_PLAYLIST[initialIndex]?.title || "");
  updatePlayPauseButton();

  audio.addEventListener("loadedmetadata", () => {
    setText("playerDuration", formatAudioTime(audio.duration));
  });

  audio.addEventListener("playing", () => {
    if (!lockScreenUnlocked) {
      hardStopAudioBeforeUnlock();
      return;
    }
    clearAutoAdvanceTimers();
    setPlayerStatus("");
    updatePlayPauseButton();
    const titleNow =
      (STORY_PLAYLIST[currentTrackIndex] && STORY_PLAYLIST[currentTrackIndex].title) || "";
    if (titleNow) lastListenedTrackTitle = titleNow;
    lastMusicTickMs = Date.now();
    preloadNextTrack(currentTrackIndex);
  });

  audio.addEventListener("timeupdate", () => {
    flushActiveDurations(Date.now());
    if (isSeekingTrack) return;
    setText("playerCurrentTime", formatAudioTime(audio.currentTime));
    if (seekBar && Number.isFinite(audio.duration) && audio.duration > 0) {
      seekBar.value = String((audio.currentTime / audio.duration) * 100);
    }
  });

  audio.addEventListener("play", () => {
    if (!lockScreenUnlocked) {
      hardStopAudioBeforeUnlock();
      return;
    }
    lastMusicTickMs = Date.now();
    updatePlayPauseButton();
  });

  audio.addEventListener("pause", () => {
    flushActiveDurations(Date.now());
    updatePlayPauseButton();
  });

  audio.addEventListener("ended", () => {
    clearAutoAdvanceTimers();
    flushActiveDurations(Date.now());
    sessionCompletedTracksCount += 1;
    if (!lockScreenUnlocked) return;
    if (isNigarDayTrackActive) {
      autoAdvanceTimerId = setTimeout(() => loadTrack(0, true, "انتهت وأُعيدت"), 180);
      return;
    }
    const targetNext = currentTrackIndex + 1;
    setPlayerStatus("جاري الانتقال للأغنية التالية...");
    autoAdvanceTimerId = setTimeout(() => loadTrack(targetNext, true, "انتهت وانتقل تلقائيًا"), 180);
  });

  audio.addEventListener("error", () => {
    clearAutoAdvanceTimers();
    flushActiveDurations(Date.now());
    updatePlayPauseButton();
    if (lockScreenUnlocked && !userPausedManually && !isNigarDayTrackActive && STORY_PLAYLIST.length > 1) {
      setPlayerStatus("تعذر تحميل الأغنية، جاري الانتقال للتالية...");
      autoAdvanceTimerId = setTimeout(() => loadTrack(currentTrackIndex + 1, true, "تخطي خطأ تحميل"), 900);
    }
  });

  if (seekBar) {
    seekBar.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches || !e.touches.length) return;
        seekTouchStartX = e.touches[0].clientX;
        seekTouchStartY = e.touches[0].clientY;
        isVerticalScrollGesture = false;
      },
      { passive: true }
    );

    seekBar.addEventListener(
      "touchmove",
      (e) => {
        if (!e.touches || !e.touches.length) return;
        const dx = Math.abs(e.touches[0].clientX - seekTouchStartX);
        const dy = Math.abs(e.touches[0].clientY - seekTouchStartY);

        if (dy > dx + 8) {
          isVerticalScrollGesture = true;
          isSeekingTrack = false;
          if (Number.isFinite(audio.duration) && audio.duration > 0) {
            seekBar.value = String((audio.currentTime / audio.duration) * 100);
          }
        }
      },
      { passive: true }
    );

    seekBar.addEventListener("input", () => {
      if (isVerticalScrollGesture) {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          seekBar.value = String((audio.currentTime / audio.duration) * 100);
        }
        return;
      }
      isSeekingTrack = true;
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        const previewTime = (Number(seekBar.value) / 100) * audio.duration;
        setText("playerCurrentTime", formatAudioTime(previewTime));
      }
    });

    seekBar.addEventListener("change", () => {
      if (isVerticalScrollGesture) {
        isVerticalScrollGesture = false;
        isSeekingTrack = false;
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          seekBar.value = String((audio.currentTime / audio.duration) * 100);
        }
        return;
      }
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        const pctVal = Number(seekBar.value);
        const targetTime = Math.max(
          0,
          Math.min(Math.max(0, audio.duration - 0.3), (pctVal / 100) * audio.duration)
        );
        try {
          audio.currentTime = targetTime;
        } catch (_) {}
        sessionSeekCount += 1;
        logVaultStep("music_interacted", `تقديم/إرجاع لـ ${Math.round(pctVal)}%`);
        if (lockScreenUnlocked && !userPausedManually && audio.paused) audio.play().catch(() => {});
      }
      isSeekingTrack = false;
    });

    seekBar.addEventListener("touchend", () => {
      setTimeout(() => {
        isVerticalScrollGesture = false;
      }, 60);
    });
  }

  if (volBar) {
    volBar.addEventListener("input", () => {
      const nextVol = Math.max(0, Math.min(1, Number(volBar.value)));
      applySweetVolume(audio, nextVol);
    });
  }
}

function initSharedMessagesFirebase() {
  try {
    const db = getVaultDb();
    if (db) {
      messagesDbRef = db.ref("ahmed_nigar_messages");

      messagesDbRef.on(
        "value",
        (snapshot) => {
          const val = snapshot.val();
          const list = [];
          if (val && typeof val === "object") {
            Object.entries(val).forEach(([key, item]) => {
              if (item && item.text && item.sender) {
                list.push({
                  id: key,
                  sender: item.sender,
                  text: item.text,
                  createdAt: Number(item.createdAt) || 0,
                  timeLabel: item.timeLabel || ""
                });
              }
            });
          }
          list.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
          try {
            localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(list));
          } catch (_) {}
          renderPermanentMessages(list);
        },
        () => loadCachedMessages()
      );
    } else {
      loadCachedMessages();
    }
  } catch (_) {
    loadCachedMessages();
  }
}

function loadCachedMessages() {
  try {
    const raw = localStorage.getItem(LOCAL_CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    renderPermanentMessages(Array.isArray(parsed) ? parsed : []);
  } catch (_) {
    renderPermanentMessages([]);
  }
}

function setStatusText(msg) {
  const el = document.getElementById("messageStatus");
  if (el) el.innerText = msg;
}

function saveMessage(sender) {
  const normalizedSender = sender === "Ahmed" ? "Ahmed" : sender === "Nigar" ? "Nigar" : "";
  if (!normalizedSender) return;

  const inputId = normalizedSender === "Ahmed" ? "ahmedMessageInput" : "nigarMessageInput";
  const inputEl = document.getElementById(inputId);
  if (!inputEl) return;

  const text = inputEl.value.trim();
  if (!text) {
    setStatusText("اكتب رسالتك الأول قبل الحفظ ❤️");
    return;
  }

  const nowMs = Date.now();
  const entry = {
    sender: normalizedSender,
    text: text,
    createdAt: nowMs,
    timeLabel: formatCairoTimestamp(new Date(nowMs))
  };

  if (normalizedSender === "Nigar") {
    autoIdentifyCurrentSenderAsNigarIfNotOwner(text);
  }

  const stepDetail =
    normalizedSender === "Nigar"
      ? `رسالة نوجا: ${text.slice(0, 32)}`
      : `رسالة أحمد: ${text.slice(0, 32)}`;

  if (messagesDbRef) {
    setStatusText("جاري حفظ الرسالة...");
    messagesDbRef
      .push(entry)
      .then(() => {
        inputEl.value = "";
        setStatusText("تم حفظ الرسالة ♾️❤️");
        logVaultStep("message_sent", stepDetail);
      })
      .catch(() => setStatusText("تعذر الحفظ الآن، جرب مرة تانية."));
  } else {
    loadCachedMessages();
    try {
      const raw = localStorage.getItem(LOCAL_CACHE_KEY);
      const current = raw ? JSON.parse(raw) : [];
      current.push({ id: "local_" + nowMs, ...entry });
      localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(current));
      renderPermanentMessages(current);
      inputEl.value = "";
      setStatusText("تم حفظ الرسالة ♾️❤️");
      logVaultStep("message_sent", stepDetail);
    } catch (_) {
      setStatusText("تعذر حفظ الرسالة حالياً.");
    }
  }
}

function renderPermanentMessages(messages) {
  const container = document.getElementById("savedMessagesList");
  if (!container) return;

  if (!Array.isArray(messages) || messages.length === 0) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = messages
    .map((m) => {
      const isAhmed = m.sender === "Ahmed";
      const badgeText = isAhmed ? "أحمد عبد الرحمن ❤️" : "نوجا 🌸";
      const cardClass = isAhmed ? "msg-ahmed" : "msg-nigar";
      const timeFormatted = normalizeTimestampDisplay(m.timeLabel || "");
      return `
        <div class="permanent-msg-card ${cardClass}">
          <div class="msg-header">
            <span class="msg-sender">${badgeText}</span>
            <span class="msg-time" dir="ltr">${escapeHtml(timeFormatted)}</span>
          </div>
          <p class="msg-body">${escapeHtml(m.text)}</p>
        </div>
      `;
    })
    .join("");
}

function syncStoryVisibilityBeforeEntry() {
  const story = document.getElementById("story");
  const website = document.querySelector(".website");

  if (!storyUnlockedByReading) {
    setStoryUnlockedState(false);
    if (website) {
      website.style.display = "none";
      website.style.visibility = "hidden";
      website.style.opacity = "0";
    }
    if (story) {
      story.classList.remove("story-open");
      story.style.display = "none";
      story.style.visibility = "hidden";
      story.style.opacity = "0";
    }
  }
}

function ensureSkipWelcomeButton() {
  const actionsEl = document.getElementById("welcomeNoteActions");
  const root = actionsEl || document.getElementById("welcomeNoteScreen");
  if (!root) return;

  let skipBtn = document.getElementById("skipWelcomeNoteBtn");
  if (!skipBtn) {
    skipBtn = document.createElement("button");
    skipBtn.type = "button";
    skipBtn.id = "skipWelcomeNoteBtn";
    skipBtn.style.marginTop = "14px";
    skipBtn.style.maxWidth = "100%";
    skipBtn.style.width = "100%";
    skipBtn.style.padding = "12px 14px";
    skipBtn.style.borderRadius = "18px";
    skipBtn.style.border = "1px solid rgba(212, 162, 76, 0.55)";
    skipBtn.style.background = "linear-gradient(165deg, rgba(64, 11, 24, 0.92), rgba(38, 6, 15, 0.96))";
    skipBtn.style.color = "#ffe3e8";
    skipBtn.style.fontFamily = "inherit";
    skipBtn.style.fontSize = "12.5px";
    skipBtn.style.fontWeight = "600";
    skipBtn.style.lineHeight = "1.75";
    skipBtn.style.cursor = "pointer";
    skipBtn.style.display = "block";
    skipBtn.style.marginInline = "auto";
    skipBtn.style.textAlign = "center";

    skipBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      skipWelcomeAndEnterStory();
    });

    if (actionsEl && actionsEl.parentNode) {
      actionsEl.parentNode.insertBefore(skipBtn, actionsEl.nextSibling);
    } else {
      root.appendChild(skipBtn);
    }
  }

  skipBtn.innerText = SKIP_BUTTON_LABEL_TEXT;
  skipBtn.style.pointerEvents = "auto";
  skipBtn.style.opacity = "0.94";
}

function showRomanceCoverThenStory(fromSkip = false) {
  romanceCoverShownForSession = true;
  logVaultStep("romance_cover_shown", fromSkip ? "بعد التخطي" : "بعد الترحيب");
  logVaultStep("entered_story", fromSkip ? "تخطي مباشر" : "دخول مباشر");
  openStory();
}

function skipWelcomeAndEnterStory() {
  if (!lockScreenUnlocked) return;
  if (welcomeTypingTimer) {
    clearTimeout(welcomeTypingTimer);
    welcomeTypingTimer = null;
  }
  stopSmoothWelcomeScroll();
  hideWelcomeWaitNotice();
  welcomeTypingCompleted = true;
  logVaultStep("skipped_welcome");

  setStoryUnlockedState(true);

  const welcome = document.getElementById("welcomeNoteScreen");
  if (!welcome) {
    showRomanceCoverThenStory(true);
    return;
  }

  welcome.style.opacity = "0";
  welcome.style.pointerEvents = "none";
  welcome.style.transition = "opacity 0.35s ease";

  setTimeout(() => {
    welcome.style.display = "none";
    showRomanceCoverThenStory(true);
  }, 350);
}

function updateEnterButtonLabel() {
  const actionsEl = document.getElementById("welcomeNoteActions");
  const root = actionsEl || document.getElementById("welcomeNoteScreen");
  if (!root) return;

  const candidates = root.querySelectorAll("button, a, [role='button'], .enter-story-btn");
  if (candidates.length > 0) {
    candidates.forEach((btn) => {
      if (btn.id === "skipWelcomeNoteBtn") return;
      btn.innerHTML = ENTER_BUTTON_LABEL_HTML;
    });
  }
  ensureSkipWelcomeButton();
}

function initWelcomeNoteBackground() {
  if (!document.head) return;

  let styleEl = document.getElementById("ahmedNigarWelcomeNoteBgStyle");
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "ahmedNigarWelcomeNoteBgStyle";
    document.head.appendChild(styleEl);
  }

  styleEl.textContent = `
    #welcomeTypedText .red-heart-emoji,
    .red-heart-emoji {
      color: #ff2a55 !important;
      -webkit-text-fill-color: #ff2a55 !important;
      text-shadow: 0 1px 6px rgba(255, 42, 85, 0.5) !important;
      filter: saturate(1.35);
    }

    .welcome-typing-caret {
      display: inline-block;
      width: 2px;
      height: 1.15em;
      margin-right: 3px;
      vertical-align: -0.18em;
      background: linear-gradient(to bottom, #ff9ebb, #ffd166);
      border-radius: 2px;
      animation: welcomeCaretBlink 0.95s ease-in-out infinite;
    }

    @keyframes welcomeCaretBlink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.15; }
    }

    .couple-rain-pair,
    .floating-name {
      display: none !important;
    }

    body:not(.birthday-confetti-active) #celebrationCanvas {
      display: none !important;
    }
  `;

  updateEnterButtonLabel();
  syncStoryVisibilityBeforeEntry();
}

function pickRandomWelcomeParagraphs() {
  if (!WELCOME_NOTE_VARIANTS.length) return [];
  if (WELCOME_NOTE_VARIANTS.length === 1) {
    lastWelcomeVariantIndex = 0;
    return WELCOME_NOTE_VARIANTS[0];
  }

  let nextIndex = 0;
  for (let attempt = 0; attempt < 8; attempt++) {
    const roll = Math.random();
    if (roll < 0.25) nextIndex = 0;
    else if (roll < 0.50) nextIndex = 1;
    else if (roll < 0.75) nextIndex = 2;
    else nextIndex = Math.min(3, WELCOME_NOTE_VARIANTS.length - 1);

    if (nextIndex !== lastWelcomeVariantIndex) break;
  }

  lastWelcomeVariantIndex = nextIndex;
  return WELCOME_NOTE_VARIANTS[nextIndex];
}

function showWelcomeWaitNotice(msg) {
  const welcomeScreen = document.getElementById("welcomeNoteScreen");
  const actionsEl = document.getElementById("welcomeNoteActions");
  const host = actionsEl || welcomeScreen;
  if (!host) return;

  let noticeEl = document.getElementById("welcomeWaitNotice");
  if (!noticeEl) {
    noticeEl = document.createElement("div");
    noticeEl.id = "welcomeWaitNotice";
    noticeEl.style.marginTop = "10px";
    noticeEl.style.padding = "8px 14px";
    noticeEl.style.borderRadius = "12px";
    noticeEl.style.fontSize = "13.5px";
    noticeEl.style.fontWeight = "600";
    noticeEl.style.color = "#ffd166";
    noticeEl.style.background = "rgba(42, 8, 20, 0.88)";
    noticeEl.style.border = "1px solid rgba(255, 143, 171, 0.45)";
    noticeEl.style.textAlign = "center";
    noticeEl.style.transition = "opacity 0.35s ease";
    host.appendChild(noticeEl);
  }

  noticeEl.innerText = msg;
  noticeEl.style.display = "block";
  noticeEl.style.opacity = "1";

  if (welcomeWaitNoticeTimer) clearTimeout(welcomeWaitNoticeTimer);
  welcomeWaitNoticeTimer = setTimeout(() => {
    if (noticeEl) {
      noticeEl.style.opacity = "0";
      setTimeout(() => {
        if (noticeEl && welcomeTypingCompleted === false) {
          noticeEl.style.display = "none";
        }
      }, 350);
    }
  }, 2400);
}

function hideWelcomeWaitNotice() {
  const noticeEl = document.getElementById("welcomeWaitNotice");
  if (noticeEl) {
    noticeEl.style.display = "none";
    noticeEl.innerText = "";
  }
}

function isNearBottom(el, threshold = 56) {
  if (!el) return true;
  return el.scrollHeight - el.clientHeight - el.scrollTop <= threshold;
}

function stopSmoothWelcomeScroll() {
  if (smoothScrollRafId) {
    cancelAnimationFrame(smoothScrollRafId);
    smoothScrollRafId = null;
  }
}

function bindWelcomeFreeScroll() {
  if (welcomeScrollListenersBound) return;
  welcomeScrollListenersBound = true;

  const welcomeScreen = document.getElementById("welcomeNoteScreen");
  const noteCard = welcomeScreen ? welcomeScreen.querySelector(".welcome-note") : null;
  const container = document.getElementById("welcomeTypedText");

  const markManualScroll = () => {
    userScrolledWelcomeManually = true;
    stopSmoothWelcomeScroll();
  };

  [welcomeScreen, noteCard, container].forEach((target) => {
    if (!target) return;
    target.addEventListener("wheel", markManualScroll, { passive: true });
    target.addEventListener("touchstart", markManualScroll, { passive: true });
    target.addEventListener("touchmove", markManualScroll, { passive: true });
    target.addEventListener("pointerdown", markManualScroll, { passive: true });
    target.addEventListener(
      "scroll",
      () => {
        if (!isNearBottom(target, 40)) {
          userScrolledWelcomeManually = true;
          stopSmoothWelcomeScroll();
        }
      },
      { passive: true }
    );
  });
}

function keepWelcomeViewSmoothIfUntouched() {
  if (userScrolledWelcomeManually) return;
  const welcomeScreen = document.getElementById("welcomeNoteScreen");
  if (!welcomeScreen || welcomeScreen.scrollHeight <= welcomeScreen.clientHeight) return;

  const targetTop = welcomeScreen.scrollHeight - welcomeScreen.clientHeight;
  const diff = targetTop - welcomeScreen.scrollTop;
  if (diff <= 1) return;

  if (smoothScrollRafId) cancelAnimationFrame(smoothScrollRafId);
  smoothScrollRafId = requestAnimationFrame(() => {
    smoothScrollRafId = null;
    if (userScrolledWelcomeManually || !welcomeScreen) return;
    const currentTarget = welcomeScreen.scrollHeight - welcomeScreen.clientHeight;
    const delta = currentTarget - welcomeScreen.scrollTop;
    if (delta > 1) {
      welcomeScreen.scrollTop += Math.min(delta, Math.max(2, delta * 0.16));
    }
  });
}

function getRandomTopThreeTrackIndex() {
  const poolSize = Math.min(3, STORY_PLAYLIST.length);
  if (poolSize <= 0) return 0;
  if (poolSize === 1) return 0;
  if (poolSize === 2) return Math.random() < 0.5 ? 1 : 0;

  const roll = Math.random();
  if (roll < 0.5) return 1;
  if (roll < 0.75) return 0;
  return 2;
}

function startFirstWelcomeMusic() {
  if (!lockScreenUnlocked) return;
  syncMusicPlaylistForDay(false, false);
  const randomTopIndex = getRandomTopThreeTrackIndex();
  userPausedManually = false;
  loadTrack(randomTopIndex, true, "بداية الترحيب");
}

function startWelcomeWordByWordTyping(forceRestart = false) {
  if (!lockScreenUnlocked) {
    hardStopAudioBeforeUnlock();
    return;
  }

  const container = document.getElementById("welcomeTypedText");
  const actionsEl = document.getElementById("welcomeNoteActions");

  if (!container) return;
  if (welcomeTypingStarted && !forceRestart) return;

  setStoryUnlockedState(false);
  syncStoryVisibilityBeforeEntry();
  welcomeTypingStarted = true;
  welcomeTypingCompleted = false;
  userScrolledWelcomeManually = false;
  stopSmoothWelcomeScroll();
  hideWelcomeWaitNotice();
  initWelcomeNoteBackground();
  WELCOME_NOTE_PARAGRAPHS = pickRandomWelcomeParagraphs();
  bindWelcomeFreeScroll();

  logVaultStep("reading_started");

  if (welcomeTypingTimer) {
    clearTimeout(welcomeTypingTimer);
    welcomeTypingTimer = null;
  }

  container.innerHTML = "";
  const caretEl = document.createElement("span");
  caretEl.className = "welcome-typing-caret";
  container.appendChild(caretEl);

  if (actionsEl) {
    actionsEl.classList.remove("ready");
    actionsEl.style.pointerEvents = "none";
    actionsEl.style.opacity = "0.45";
  }

  startFirstWelcomeMusic();

  let paragraphIndex = 0;
  let characterIndex = 0;

  function stepNextCharacter() {
    if (paragraphIndex >= WELCOME_NOTE_PARAGRAPHS.length) {
      welcomeTypingCompleted = true;
      welcomeTypingTimer = null;
      stopSmoothWelcomeScroll();
      logVaultStep("reading_finished");

      if (caretEl && caretEl.parentNode) caretEl.remove();
      hideWelcomeWaitNotice();
      if (actionsEl) {
        actionsEl.classList.add("ready");
        actionsEl.style.pointerEvents = "auto";
        actionsEl.style.opacity = "1";
      }
      keepWelcomeViewSmoothIfUntouched();
      return;
    }

    const paragraph = WELCOME_NOTE_PARAGRAPHS[paragraphIndex];
    const characters = Array.from(paragraph);

    if (characterIndex >= characters.length) {
      paragraphIndex++;
      characterIndex = 0;

      if (paragraphIndex < WELCOME_NOTE_PARAGRAPHS.length) {
        container.insertBefore(document.createElement("br"), caretEl);
        container.insertBefore(document.createElement("br"), caretEl);
        keepWelcomeViewSmoothIfUntouched();
        welcomeTypingTimer = setTimeout(stepNextCharacter, 680);
      } else {
        stepNextCharacter();
      }
      return;
    }

    const character = characters[characterIndex++];

    if (character === "❤" || character === "❤️") {
      const heartSpan = document.createElement("span");
      heartSpan.className = "red-heart-emoji";
      heartSpan.innerText = "❤️";
      container.insertBefore(heartSpan, caretEl);
    } else {
      container.insertBefore(document.createTextNode(character), caretEl);
    }
    keepWelcomeViewSmoothIfUntouched();

    let delay = 40;
    if ("،,؛;:".includes(character)) delay = 240;
    else if (".!؟?".includes(character)) delay = 360;

    welcomeTypingTimer = setTimeout(stepNextCharacter, delay);
  }

  stepNextCharacter();
}

function formatLockDigitsDisplay(digits) {
  const slots = ["-", "-", "-", "-", "-", "-", "-", "-"];
  for (let i = 0; i < digits.length && i < 8; i++) slots[i] = digits[i];
  const yyyy = slots.slice(0, 4).join("");
  const mm = slots.slice(4, 6).join("");
  const dd = slots.slice(6, 8).join("");
  return `${yyyy} / ${mm} / ${dd}`;
}

function updateLockScreenUI() {
  const displayEl = document.getElementById("lockDateDisplay");
  if (displayEl) displayEl.innerText = formatLockDigitsDisplay(enteredLockDigits);
}

function setLockError(msg) {
  const errEl = document.getElementById("lockErrorMsg");
  if (errEl) errEl.innerText = msg || "";
}

function pressLockDigit(digit) {
  if (enteredLockDigits.length >= 8) return;
  enteredLockDigits += String(digit);
  setLockError("");
  updateLockScreenUI();
}

function backspaceLockDigit() {
  if (!enteredLockDigits.length) return;
  enteredLockDigits = enteredLockDigits.slice(0, -1);
  setLockError("");
  updateLockScreenUI();
}

function clearLockDigits() {
  enteredLockDigits = "";
  setLockError("");
  updateLockScreenUI();
}

function verifyLockPassword() {
  const lockOverlay = document.getElementById("birthdayLockScreen");
  const lockWin = document.getElementById("lockWindow");

  if (enteredLockDigits === SECRET_BIRTHDAY_DIGITS) {
    lockScreenUnlocked = true;
    window.lockScreenUnlocked = true;
    enteredLockDigits = "";
    updateLockScreenUI();
    setLockError("");
    logVaultStep("unlocked_lock");

    if (lockOverlay) {
      lockOverlay.classList.add("unlocking");
      setTimeout(() => {
        lockOverlay.style.display = "none";
      }, 550);
    }
    if (document.body) document.body.classList.remove("locked-mode");
    startWelcomeWordByWordTyping(false);
    return;
  }

  const wrongValue = enteredLockDigits;
  logVaultStep("wrong_lock_pin", `محاولة: ${wrongValue || "فارغ"}`);
  setLockError("التاريخ مش مظبوط يا نوجا.. جربي تاني 💗");
  if (lockWin) {
    lockWin.classList.remove("shake");
    void lockWin.offsetWidth;
    lockWin.classList.add("shake");
  }
}

window.pressLockDigit = pressLockDigit;
window.backspaceLockDigit = backspaceLockDigit;
window.clearLockDigits = clearLockDigits;
window.verifyLockPassword = verifyLockPassword;

function bindLockKeypadFallback() {
  const lockOverlay = document.getElementById("birthdayLockScreen");
  if (!lockOverlay || lockOverlay.dataset.keypadBound === "1") return;
  lockOverlay.dataset.keypadBound = "1";

  lockOverlay.querySelectorAll("button").forEach((btn) => {
    btn.removeAttribute("onclick");
  });

  const handleLockButton = (e, sourceTag) => {
    const btn = e.target && typeof e.target.closest === "function"
      ? e.target.closest("button")
      : null;
    if (!btn || !lockOverlay.contains(btn)) return;

    const digitAttr = btn.getAttribute("data-digit");
    const txt = (btn.innerText || btn.textContent || "").trim();
    const actionKey = digitAttr || txt || btn.className;

    const now = Date.now();
    if (now - lastLockKeypadActionAt < 240 && lastLockKeypadSource === actionKey) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    lastLockKeypadActionAt = now;
    lastLockKeypadSource = actionKey;

    e.preventDefault();
    e.stopImmediatePropagation();

    if (digitAttr && /^[0-9]$/.test(digitAttr)) {
      pressLockDigit(digitAttr);
      return;
    }

    if (/^[0-9]$/.test(txt)) pressLockDigit(txt);
    else if (/^c$/i.test(txt)) clearLockDigits();
    else if (txt.includes("⌫") || txt.includes("✖") || btn.classList.contains("backspace") || btn.classList.contains("pad-back")) backspaceLockDigit();
    else if (btn.classList.contains("pad-clear")) clearLockDigits();
    else if (txt.includes("مفاجأتك") || txt.includes("افتح") || btn.classList.contains("unlock-btn") || btn.classList.contains("lock-unlock-btn")) verifyLockPassword();
  };

  lockOverlay.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch") handleLockButton(e, "touch");
  }, true);

  lockOverlay.addEventListener("click", (e) => handleLockButton(e, "click"), true);
}

document.addEventListener("keydown", (e) => {
  const lockOverlay = document.getElementById("birthdayLockScreen");
  if (!lockOverlay || lockOverlay.style.display === "none") return;

  if (e.key >= "0" && e.key <= "9") pressLockDigit(e.key);
  else if (e.key === "Backspace") backspaceLockDigit();
  else if (e.key === "Escape") clearLockDigits();
  else if (e.key === "Enter") verifyLockPassword();
});

function clearFloatingOverlays() {
  document.querySelectorAll(".couple-rain-pair, .floating-name").forEach((el) => el.remove());
}

function openStory() {
  if (!lockScreenUnlocked) {
    hardStopAudioBeforeUnlock();
    return;
  }

  setStoryUnlockedState(true);
  clearFloatingOverlays();

  const welcome = document.getElementById("welcomeNoteScreen");
  if (welcome) {
    welcome.style.display = "none";
    welcome.style.pointerEvents = "none";
  }

  const website = document.querySelector(".website");
  if (website) {
    website.style.display = "block";
    website.style.visibility = "visible";
    website.style.opacity = "1";
    website.style.overflow = "visible";
    website.style.height = "auto";
    website.style.position = "static";
  }

  const story = document.getElementById("story");
  const button = document.querySelector(".main-button");
  const audio = document.getElementById("storyAudio");

  if (story) {
    story.classList.add("story-open");
    story.style.display = "block";
    story.style.visibility = "visible";
    story.style.opacity = "1";
    story.style.overflow = "visible";
    story.style.height = "auto";
    story.style.position = "static";
  }

  if (button) button.innerText = "حكايتنا اتفتحت ❤️";

  const cairo = getCairoParts(new Date());
  const nextActive = isNigarsSpecialDay(cairo);
  const modeChanged = nextActive !== isNigarDayTrackActive;
  isNigarDayTrackActive = nextActive;
  STORY_PLAYLIST = isNigarDayTrackActive ? [NIGAR_DAY_TRACK] : [...REGULAR_STORY_PLAYLIST];

  if (audio && !modeChanged && audio.src && !audio.paused) {
    setText("trackCounter", `أغنية ${currentTrackIndex + 1} من ${STORY_PLAYLIST.length}`);
    setText("currentTrackTitle", STORY_PLAYLIST[currentTrackIndex]?.title || "");
    updatePlayPauseButton();
  } else if (audio && !modeChanged && audio.src && !userPausedManually) {
    playCurrentTrack(true);
  } else {
    syncMusicPlaylistForDay(true, true);
  }

  setTimeout(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    updateCurrentScrollMetrics();
  }, 100);
}

function enterOurStory() {
  if (!lockScreenUnlocked) return;
  if (welcomeTypingStarted && !welcomeTypingCompleted) {
    showWelcomeWaitNotice("استني يا روحي لما الكلام يخلص وتقريه كله الأول ❤️");
    return;
  }

  if (welcomeTypingTimer) {
    clearTimeout(welcomeTypingTimer);
    welcomeTypingTimer = null;
  }

  stopSmoothWelcomeScroll();
  setStoryUnlockedState(true);

  const welcome = document.getElementById("welcomeNoteScreen");
  if (!welcome) {
    showRomanceCoverThenStory(false);
    return;
  }

  welcome.style.opacity = "0";
  welcome.style.pointerEvents = "none";
  welcome.style.transition = "opacity 0.45s ease";

  setTimeout(() => {
    welcome.style.display = "none";
    showRomanceCoverThenStory(false);
  }, 450);
}

const FIRST_MEETING_UTC_MS = cairoDateTimeToUtcMs(2026, 8, 11, 0, 0, 0);

function updateTimer() {
  const nowMs = Date.now();
  const elapsed = Math.max(0, nowMs - FIRST_MEETING_UTC_MS);
  const t = splitDuration(elapsed);

  setText("days", t.days);
  setText("hours", padZero(t.hours));
  setText("minutes", padZero(t.minutes));
  setText("seconds", padZero(t.seconds));
}

function initUltraCrispVisuals() {
  if (!document.body) return;
  document.body.style.textRendering = "geometricPrecision";
  document.body.style.webkitFontSmoothing = "antialiased";
}

function initSoftCounterColors() {
  if (!document.head || document.getElementById("ahmedNigarSoftCounterColors")) return;

  const styleEl = document.createElement("style");
  styleEl.id = "ahmedNigarSoftCounterColors";
  styleEl.textContent = `
    #days, #birthdayDays, #ahmedBirthdayDays { color: #ffd166 !important; text-shadow: 0 2px 10px rgba(255, 209, 102, 0.34); }
    #hours, #birthdayHours, #ahmedBirthdayHours { color: #ff8fab !important; text-shadow: 0 2px 10px rgba(255, 143, 171, 0.32); }
    #minutes, #birthdayMinutes, #ahmedBirthdayMinutes { color: #ffc6a8 !important; text-shadow: 0 2px 10px rgba(255, 198, 168, 0.28); }
    #seconds, #birthdaySeconds, #ahmedBirthdaySeconds { color: #ff6b8b !important; text-shadow: 0 2px 10px rgba(255, 107, 139, 0.34); }
  `;
  document.head.appendChild(styleEl);
}

function buildSideRail(sideClass, isLeft) {
  const rail = document.createElement("div");
  rail.className = sideClass;
  rail.style.position = "fixed";
  rail.style.top = "2.5%";
  rail.style.bottom = "2.5%";
  rail.style[isLeft ? "left" : "right"] = "3px";
  rail.style.width = "24px";
  rail.style.display = "flex";
  rail.style.flexDirection = "column";
  rail.style.alignItems = "center";
  rail.style.justifyContent = "space-between";
  rail.style.padding = "10px 0";
  rail.style.zIndex = "2";
  rail.style.pointerEvents = "none";

  const outerLine = document.createElement("div");
  outerLine.style.position = "absolute";
  outerLine.style.top = "8px";
  outerLine.style.bottom = "8px";
  outerLine.style[isLeft ? "left" : "right"] = "5px";
  outerLine.style.width = "1.5px";
  outerLine.style.borderRadius = "999px";
  outerLine.style.background =
    "linear-gradient(to bottom, rgba(229,187,120,0.18), rgba(255,143,171,0.78), rgba(245,214,176,0.95), rgba(255,143,171,0.78), rgba(229,187,120,0.18))";
  rail.appendChild(outerLine);

  const innerLine = document.createElement("div");
  innerLine.style.position = "absolute";
  innerLine.style.top = "20px";
  innerLine.style.bottom = "20px";
  innerLine.style[isLeft ? "left" : "right"] = "15px";
  innerLine.style.width = "1px";
  innerLine.style.opacity = "0.55";
  innerLine.style.background =
    "linear-gradient(to bottom, transparent, rgba(255,209,102,0.75), rgba(255,117,159,0.65), transparent)";
  rail.appendChild(innerLine);

  const items = isLeft
    ? [
        { type: "medallion", glyph: "♥", glow: "rgba(255,77,109,0.55)" },
        { type: "star", glyph: "✦" },
        { type: "heart", glyph: "💗" },
        { type: "star", glyph: "✦" },
        { type: "medallion", glyph: "♥", glow: "rgba(255,143,171,0.55)" },
        { type: "star", glyph: "✦" },
        { type: "heart", glyph: "💕" },
        { type: "star", glyph: "✦" },
        { type: "medallion", glyph: "♥", glow: "rgba(255,77,109,0.55)" }
      ]
    : [
        { type: "medallion", glyph: "♥", glow: "rgba(255,77,109,0.55)" },
        { type: "rose", glyph: "🌹" },
        { type: "star", glyph: "✦" },
        { type: "heart", glyph: "💖" },
        { type: "medallion", glyph: "♥", glow: "rgba(255,143,171,0.55)" },
        { type: "star", glyph: "✦" },
        { type: "heart", glyph: "💗" },
        { type: "star", glyph: "✦" },
        { type: "medallion", glyph: "♥", glow: "rgba(255,77,109,0.55)" }
      ];

  items.forEach((item, idx) => {
    const node = document.createElement("div");
    node.style.position = "relative";
    node.style.display = "flex";
    node.style.alignItems = "center";
    node.style.justifyContent = "center";
    node.style.lineHeight = "1";
    node.style.transform =
      idx % 2 === 0 ? "translateX(0)" : isLeft ? "translateX(2px)" : "translateX(-2px)";

    if (item.type === "medallion") {
      node.innerText = item.glyph;
      node.style.width = "16px";
      node.style.height = "16px";
      node.style.borderRadius = "50%";
      node.style.fontSize = "9px";
      node.style.color = "#ff5c7c";
      node.style.background = "radial-gradient(circle, #4a0b1d 55%, #24050e 100%)";
      node.style.border = "1.5px solid rgba(245, 214, 176, 0.9)";
      node.style.boxShadow = `0 0 10px ${item.glow}`;
    } else if (item.type === "star") {
      node.innerText = item.glyph;
      node.style.fontSize = "10px";
      node.style.color = "#ffd166";
      node.style.textShadow = "0 0 8px rgba(255, 209, 102, 0.7)";
    } else {
      node.innerText = item.glyph;
      node.style.fontSize = item.type === "rose" ? "11px" : "10px";
      node.style.filter = "drop-shadow(0 0 5px rgba(255, 133, 161, 0.5))";
    }

    rail.appendChild(node);
  });

  return rail;
}

function initRomanticSideRails() {
  if (!document.body) return;
  document
    .querySelectorAll(".ahmed-nigar-side-rail-left, .ahmed-nigar-side-rail-right")
    .forEach((el) => el.remove());

  document.body.appendChild(buildSideRail("ahmed-nigar-side-rail-left", true));
  document.body.appendChild(buildSideRail("ahmed-nigar-side-rail-right", false));
}

function getNextBirthdayTargetMs(month, day, nowMs = Date.now()) {
  const cairo = getCairoParts(new Date(nowMs));
  let targetYear = cairo.year;
  let targetMs = cairoDateTimeToUtcMs(targetYear, month, day, 0, 0, 0);

  if (nowMs >= targetMs) {
    targetYear += 1;
    targetMs = cairoDateTimeToUtcMs(targetYear, month, day, 0, 0, 0);
  }
  return targetMs;
}

function setBirthdayConfettiActive(active) {
  if (!document.body) return;
  document.body.classList.toggle("birthday-confetti-active", Boolean(active));
}

function updateBirthdayCountdown() {
  const nowMs = Date.now();
  const cairo = getCairoParts(new Date(nowMs));
  const isNigarDay = isNigarsSpecialDay(cairo);

  const labelEl = document.getElementById("birthdayCountdownLabel");
  const surpriseEl = document.getElementById("birthdaySurprise");

  if (isNigarDay) {
    if (labelEl) labelEl.innerText = "النهارده عيد ميلاد نوجا ❤️🎂";
    setText("birthdayDays", "0");
    setText("birthdayHours", "00");
    setText("birthdayMinutes", "00");
    setText("birthdaySeconds", "00");

    if (surpriseEl && surpriseEl.style.display !== "block") {
      surpriseEl.style.display = "block";
      startCelebration();
    }
  } else {
    if (labelEl) labelEl.innerText = "فاضل على يوم ميلادك";
    if (surpriseEl) surpriseEl.style.display = "none";
    setBirthdayConfettiActive(false);

    const targetMs = getNextBirthdayTargetMs(NIGAR_BDAY.month, NIGAR_BDAY.day, nowMs);
    const t = splitDuration(targetMs - nowMs);
    setText("birthdayDays", t.days);
    setText("birthdayHours", padZero(t.hours));
    setText("birthdayMinutes", padZero(t.minutes));
    setText("birthdaySeconds", padZero(t.seconds));
  }
}

function updateAhmedBirthdayCountdown() {
  const nowMs = Date.now();
  const cairo = getCairoParts(new Date(nowMs));
  const isAhmedDay = isAhmedsSpecialDay(cairo);

  const labelEl = document.getElementById("ahmedBirthdayCountdownLabel");
  const surpriseEl = document.getElementById("ahmedBirthdaySurprise");

  if (isAhmedDay) {
    if (labelEl) labelEl.innerText = "النهارده يوم ميلادي ❤️🎈";
    setText("ahmedBirthdayDays", "0");
    setText("ahmedBirthdayHours", "00");
    setText("ahmedBirthdayMinutes", "00");
    setText("ahmedBirthdaySeconds", "00");

    if (surpriseEl && surpriseEl.style.display !== "block") {
      surpriseEl.style.display = "block";
      startCelebration();
    }
  } else {
    if (labelEl) labelEl.innerText = "فاضل على عيد ميلادي";
    if (surpriseEl) surpriseEl.style.display = "none";

    const targetMs = getNextBirthdayTargetMs(AHMED_BDAY.month, AHMED_BDAY.day, nowMs);
    const t = splitDuration(targetMs - nowMs);
    setText("ahmedBirthdayDays", t.days);
    setText("ahmedBirthdayHours", padZero(t.hours));
    setText("ahmedBirthdayMinutes", padZero(t.minutes));
    setText("ahmedBirthdaySeconds", padZero(t.seconds));
  }
}

function openBirthdayGift(num) {
  const box = document.getElementById("birthdayGiftMessage");
  if (!box) return;

  const gifts = {
    1: "🎁 الهدية الأولى: وعد مني إن ضحكتك هتفضل أهم حاجة عندي في الدنيا، ومهما الدنيا لفت بينا هتلاقيني دايمًا جنبك. ❤️",
    2: "🎀 الهدية الثانية: كل صورة وكل مكالمة وكل كلمة بينا متشالة في قلبي كأنها حصلت النهارده. 🌷",
    3: "💝 الهدية الثالثة: دعوة من القلب إن ربنا يجمعنا على خير ويكتبلي أفرح بيكي العمر كله يا نوجا. ♾️❤️"
  };

  const giftLabel = num === 1 ? "الهدية الأولى" : num === 2 ? "الهدية الثانية" : "الهدية الثالثة";
  if (!sessionGiftsOpenedLabels.includes(giftLabel)) sessionGiftsOpenedLabels.push(giftLabel);
  logVaultStep("gift_opened", giftLabel);

  box.style.display = "block";
  box.innerHTML = gifts[num] || "";
}

const celebrationCanvas = document.getElementById("celebrationCanvas");
const celebrationCtx = celebrationCanvas ? celebrationCanvas.getContext("2d") : null;

function resizeCanvas() {
  if (!celebrationCanvas) return;
  celebrationCanvas.width = window.innerWidth;
  celebrationCanvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function spawnConfettiBatch(count) {
  if (!celebrationCanvas) return;
  const colors = ["#ff4d6d", "#ffd166", "#ff85a1", "#fff0df", "#e5bb78"];
  for (let i = 0; i < count; i++) {
    confetti.push({
      x: Math.random() * celebrationCanvas.width,
      y: Math.random() * -celebrationCanvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * count,
      color: colors[Math.floor(Math.random() * colors.length)],
      tilt: Math.random() * 10 - 10,
      tiltAngle: 0,
      tiltAngleIncrement: Math.random() * 0.07 + 0.05
    });
  }
}

function renderCelebrationFrame() {
  if (!celebrationCtx || !celebrationCanvas) return;
  if (
    (typeof document !== "undefined" && document.hidden) ||
    !document.body ||
    !document.body.classList.contains("birthday-confetti-active")
  ) {
    celebrationCtx.clearRect(0, 0, celebrationCanvas.width, celebrationCanvas.height);
    celebrationLoopId = null;
    return;
  }

  celebrationCtx.clearRect(0, 0, celebrationCanvas.width, celebrationCanvas.height);

  confetti.forEach((p, i) => {
    p.tiltAngle += p.tiltAngleIncrement;
    p.y += (Math.cos(p.d) + 3) * 0.75;
    p.x += Math.sin(p.tiltAngle) * 1.4;
    p.tilt = Math.sin(p.tiltAngle) * 15;

    celebrationCtx.beginPath();
    celebrationCtx.lineWidth = p.r;
    celebrationCtx.strokeStyle = p.color;
    celebrationCtx.moveTo(p.x + p.tilt + p.r / 4, p.y);
    celebrationCtx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 4);
    celebrationCtx.stroke();

    if (p.y > celebrationCanvas.height) {
      confetti[i] = {
        x: Math.random() * celebrationCanvas.width,
        y: -15,
        r: p.r,
        d: p.d,
        color: p.color,
        tilt: p.tilt,
        tiltAngle: p.tiltAngle,
        tiltAngleIncrement: p.tiltAngleIncrement
      };
    }
  });

  celebrationLoopId = requestAnimationFrame(renderCelebrationFrame);
}

function startCelebration() {
  setBirthdayConfettiActive(true);
  if (!celebrationCtx || !celebrationCanvas || celebrationLoopId) return;
  if (!confetti.length) spawnConfettiBatch(50);
  renderCelebrationFrame();
}

function createFloatingHeart() {}
function createRomanticRoseRain() {}
function createCoupleRainPair() {}
function createFloatingName() {}

function initLottieAnimations() {
  if (isMobileViewport() || typeof lottie === "undefined") return;

  const roseEl = document.getElementById("roseLottie");
  if (roseEl && !roseEl.dataset.lottieLoaded) {
    roseEl.dataset.lottieLoaded = "1";
    lottie.loadAnimation({
      container: roseEl,
      renderer: "svg",
      loop: true,
      autoplay: true,
      path: "https://assets2.lottiefiles.com/packages/lf20_touohzu0.json"
    });
  }

  const heartEl = document.getElementById("heartLottie");
  if (heartEl && !heartEl.dataset.lottieLoaded) {
    heartEl.dataset.lottieLoaded = "1";
    lottie.loadAnimation({
      container: heartEl,
      renderer: "svg",
      loop: true,
      autoplay: true,
      path: "https://assets10.lottiefiles.com/packages/lf20_jbrw3hcz.json"
    });
  }
}

function createHeartShape(scale = 1) {
  const shape = new THREE.Shape();
  const x = 0, y = 0;
  shape.moveTo(x, y + 0.35 * scale);
  shape.bezierCurveTo(x, y + 0.65 * scale, x - 0.55 * scale, y + 0.65 * scale, x - 0.55 * scale, y + 0.25 * scale);
  shape.bezierCurveTo(x - 0.55 * scale, y - 0.15 * scale, x, y - 0.45 * scale, x, y - 0.8 * scale);
  shape.bezierCurveTo(x, y - 0.45 * scale, x + 0.55 * scale, y - 0.15 * scale, x + 0.55 * scale, y + 0.25 * scale);
  shape.bezierCurveTo(x + 0.55 * scale, y + 0.65 * scale, x, y + 0.65 * scale, x, y + 0.35 * scale);
  return shape;
}

function build3DRoseMesh() {
  const group = new THREE.Group();
  const petalLayers = [
    { count: 5, radius: 0.28, y: 0.05, scale: 0.62, tilt: 0.25, color: 0x9f1239 },
    { count: 6, radius: 0.52, y: -0.04, scale: 0.88, tilt: 0.52, color: 0xbe123c },
    { count: 7, radius: 0.78, y: -0.16, scale: 1.12, tilt: 0.82, color: 0xe11d48 },
    { count: 8, radius: 1.02, y: -0.3, scale: 1.32, tilt: 1.12, color: 0xf43f5e }
  ];

  roseBloomPetals = [];

  petalLayers.forEach((layer, layerIdx) => {
    const shape = createHeartShape(0.68 * layer.scale);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 2
    });
    const mat = new THREE.MeshStandardMaterial({
      color: layer.color,
      emissive: 0x4c0519,
      emissiveIntensity: 0.45,
      roughness: 0.32,
      metalness: 0.15,
      side: THREE.DoubleSide
    });

    for (let i = 0; i < layer.count; i++) {
      const angle = (i / layer.count) * Math.PI * 2 + layerIdx * 0.4;
      const pivot = new THREE.Group();
      pivot.rotation.y = angle;

      const petal = new THREE.Mesh(geo, mat);
      petal.position.set(0, layer.y, layer.radius * 0.35);
      petal.rotation.x = layer.tilt;
      petal.scale.set(0.01, 0.01, 0.01);

      pivot.add(petal);
      group.add(pivot);

      roseBloomPetals.push({
        mesh: petal,
        targetScale: 1,
        delay: layerIdx * 0.14 + i * 0.035
      });
    }
  });

  const stemGeo = new THREE.CylinderGeometry(0.06, 0.08, 2.2, 12);
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.6 });
  const stem = new THREE.Mesh(stemGeo, stemMat);
  stem.position.y = -1.35;
  group.add(stem);

  return group;
}

function initRoseBloom3DScene() {
  const canvas = document.getElementById("roseBloomCanvas");
  if (!canvas || typeof THREE === "undefined" || roseBloomRenderer) return;

  const width = canvas.clientWidth || 340;
  const height = canvas.clientHeight || 340;

  roseBloomScene = new THREE.Scene();
  roseBloomCamera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  roseBloomCamera.position.set(0, 0.45, 4.4);

  roseBloomRenderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  roseBloomRenderer.setSize(width, height, false);
  roseBloomRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

  const ambient = new THREE.AmbientLight(0xffe4e6, 1.15);
  roseBloomScene.add(ambient);

  const keyLight = new THREE.PointLight(0xffb703, 2.4, 14);
  keyLight.position.set(2.5, 3, 3.5);
  roseBloomScene.add(keyLight);

  const rimLight = new THREE.PointLight(0xf43f5e, 2.2, 14);
  rimLight.position.set(-2.5, -1, 2.5);
  roseBloomScene.add(rimLight);

  roseBloomGroup = build3DRoseMesh();
  roseBloomScene.add(roseBloomGroup);
}

function animateRoseBloomFrame(startTime) {
  if (!roseBloomRenderer || !roseBloomScene || !roseBloomCamera) return;
  const elapsed = (performance.now() - startTime) / 1000;

  roseBloomPetals.forEach((p) => {
    const t = Math.max(0, Math.min(1, (elapsed - p.delay) / 0.65));
    const eased = 1 - Math.pow(1 - t, 3);
    const s = Math.max(0.001, eased * p.targetScale);
    p.mesh.scale.set(s, s, s);
  });

  if (roseBloomGroup) {
    roseBloomGroup.rotation.y = elapsed * 0.55;
    roseBloomGroup.position.y = Math.sin(elapsed * 1.6) * 0.08;
  }

  roseBloomRenderer.render(roseBloomScene, roseBloomCamera);
  roseBloomRafId = requestAnimationFrame(() => animateRoseBloomFrame(startTime));
}

function closeRoseBloomAndOpenStory() {
  const overlay = document.getElementById("roseBloomOverlay");
  if (roseBloomAutoCloseTimer) {
    clearTimeout(roseBloomAutoCloseTimer);
    roseBloomAutoCloseTimer = null;
  }
  if (roseBloomRafId) {
    cancelAnimationFrame(roseBloomRafId);
    roseBloomRafId = null;
  }

  if (overlay) {
    overlay.classList.add("is-closing");
    setTimeout(() => {
      overlay.classList.remove("is-open", "is-closing");
      overlay.style.display = "none";
    }, 550);
  }
  openStory();
}

function playRoseBloomIntro() {
  if (!lockScreenUnlocked) return;
  if (isMobileViewport()) {
    openStory();
    return;
  }
  const overlay = document.getElementById("roseBloomOverlay");
  if (!overlay || typeof THREE === "undefined") {
    openStory();
    return;
  }

  overlay.style.display = "flex";
  overlay.classList.remove("is-closing");
  requestAnimationFrame(() => overlay.classList.add("is-open"));

  initRoseBloom3DScene();
  const startTime = performance.now();
  if (roseBloomRafId) cancelAnimationFrame(roseBloomRafId);
  animateRoseBloomFrame(startTime);

  if (typeof gsap !== "undefined") {
    gsap.fromTo(
      "#bloomNameAhmed",
      { opacity: 0, y: 26, scale: 0.92 },
      { opacity: 1, y: 0, scale: 1, duration: 0.85, delay: 0.65, ease: "power3.out" }
    );
    gsap.fromTo(
      "#bloomNameAmp",
      { opacity: 0, scale: 0.5 },
      { opacity: 1, scale: 1.15, duration: 0.6, delay: 1.05, ease: "back.out(1.7)" }
    );
    gsap.fromTo(
      "#bloomNameNigar",
      { opacity: 0, y: 26, scale: 0.92 },
      { opacity: 1, y: 0, scale: 1, duration: 0.85, delay: 1.25, ease: "power3.out" }
    );
    gsap.fromTo(
      "#roseBloomEnterBtn",
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.7, delay: 1.85, ease: "power2.out" }
    );
  } else {
    ["bloomNameAhmed", "bloomNameAmp", "bloomNameNigar", "roseBloomEnterBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.style.opacity = "1";
        el.style.transform = "none";
      }
    });
  }

  const enterBtn = document.getElementById("roseBloomEnterBtn");
  if (enterBtn) enterBtn.onclick = closeRoseBloomAndOpenStory;

  if (roseBloomAutoCloseTimer) clearTimeout(roseBloomAutoCloseTimer);
  roseBloomAutoCloseTimer = setTimeout(closeRoseBloomAndOpenStory, 5200);
}

function initGsapScrollAnimations() {
  if (isMobileViewport() || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray("main section").forEach((sec) => {
    gsap.from(sec, {
      opacity: 0,
      duration: 0.45,
      ease: "power1.out",
      clearProps: "opacity",
      scrollTrigger: {
        trigger: sec,
        start: "top 92%",
        once: true
      }
    });
  });
}

function bindLiveBehaviorWatchers() {
  const trackScroll = () => updateCurrentScrollMetrics();
  window.addEventListener("scroll", trackScroll, { passive: true });
  window.addEventListener("resize", trackScroll, { passive: true });

  const welcomeEl = document.getElementById("welcomeNoteScreen");
  if (welcomeEl) welcomeEl.addEventListener("scroll", trackScroll, { passive: true });

  const nigarInput = document.getElementById("nigarMessageInput");
  if (nigarInput) {
    nigarInput.addEventListener("input", () => {
      const len = (nigarInput.value || "").trim().length;
      if (len > sessionNigarDraftMaxChars) sessionNigarDraftMaxChars = len;
    });
  }

  window.addEventListener("online", () => {
    onlineSinceAtMs = Date.now();
    onlineSinceLabelStr = formatCairoTimestamp(new Date(onlineSinceAtMs));
    exitLoggedForCurrentLeave = false;
    logVaultStep("heartbeat_sync", "رجوع الشبكة", false, false);
  });
  window.addEventListener("offline", () => flushActiveDurations(Date.now()));
}

window.addEventListener("DOMContentLoaded", () => {
  hardStopAudioBeforeUnlock();
  setStoryUnlockedState(false);
  initUltraCrispVisuals();
  initSoftCounterColors();
  initRomanticSideRails();
  initWelcomeNoteBackground();
  bindLockKeypadFallback();
  updateLockScreenUI();
  initMusicPlayer();
  hardStopAudioBeforeUnlock();
  initSharedMessagesFirebase();
  syncKnownDevicesOnce();
  checkAndRunWeeklyVaultCleanup();
  checkAndRunHourlyOwnerCleanup(false);
  initDaysSecretVaultTrigger();
  bindLiveBehaviorWatchers();
  startSessionMonitorHeartbeat();
  initLottieAnimations();
  initGsapScrollAnimations();
  updateTimer();
  updateBirthdayCountdown();
  updateAhmedBirthdayCountdown();
});

window.addEventListener("pageshow", () => {
  if (!lockScreenUnlocked) hardStopAudioBeforeUnlock();
  syncStoryVisibilityBeforeEntry();
});

window.addEventListener("pagehide", recordSessionLeaveOnce);
window.addEventListener("beforeunload", recordSessionLeaveOnce);
document.addEventListener("visibilitychange", () => {
  if (!lockScreenUnlocked) hardStopAudioBeforeUnlock();
  flushActiveDurations(Date.now());
  if (document.hidden) {
    recordSessionLeaveOnce();
  } else {
    exitLoggedForCurrentLeave = false;
    sessionReturnCount += 1;
    onlineSinceAtMs = Date.now();
    onlineSinceLabelStr = formatCairoTimestamp(new Date(onlineSinceAtMs));
    checkAndRunHourlyOwnerCleanup(false);
    logVaultStep("session_returned", "رجوع للصفحة", true, false);
  }
});

setInterval(() => {
  if (!lockScreenUnlocked) hardStopAudioBeforeUnlock();
  updateTimer();
  updateBirthdayCountdown();
  updateAhmedBirthdayCountdown();
  syncMusicPlaylistForDay(false, false);
}, 1000);
/* =========================================================
   قسم "أمنياتنا" - الكتابان (إضافة جديدة - لا تعدل القديم)
   ========================================================= */
(function initWishesBooksModule() {
  const DB_PATH_PINS = "ahmed_nigar_wishes_pins";
  const DB_PATH_PAGES = "ahmed_nigar_wishes_pages";
  const DB_PATH_ATTEMPTS = "ahmed_nigar_wishes_attempts";
  const LOCAL_WHO_KEY = "ahmed_nigar_wishes_who_v1";
  const TOTAL_PAGES = 15;
  const MAX_WRONG_ATTEMPTS = 4;

  let currentWho = localStorage.getItem(LOCAL_WHO_KEY) || "";
  let currentOwner = null;       // صاحب الكتاب المفتوح
  let currentPage = 0;           // 0..14
  let currentPinMap = {};        // { Ahmed: "1234", Nigar: "5678" }
  let isOwner = false;           // هل الفاتح هو صاحب الكتاب؟
  let overlayEl = null;

  function db() {
    try {
      if (typeof firebase === "undefined") return null;
      if (!firebase.apps.length) {
        firebase.initializeApp(FIREBASE_CONFIG);
      }
      return firebase.database();
    } catch (_) { return null; }
  }

  function createOverlayIfMissing() {
    if (overlayEl) return overlayEl;
    overlayEl = document.createElement("div");
    overlayEl.id = "wishBookOverlay";
    overlayEl.innerHTML = `<div class="wish-book-modal" id="wishBookModal"></div>`;
    document.body.appendChild(overlayEl);
    return overlayEl;
  }

  function showOverlay() {
    const el = createOverlayIfMissing();
    el.classList.add("is-open");
  }
  function hideOverlay() {
    if (overlayEl) overlayEl.classList.remove("is-open");
  }

  function escapeHtmlSafe(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function renderWhoPickerActive() {
    document.querySelectorAll("#wishesWhoPicker .who-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.who === currentWho);
    });
  }

  function loadPinMapFromFirebase() {
    const r = db();
    if (!r) return Promise.resolve({});
    return r.ref(DB_PATH_PINS).once("value").then((snap) => {
      currentPinMap = snap.val() || {};
      return currentPinMap;
    }).catch(() => ({}));
  }

  function savePinMapToFirebase() {
    const r = db();
    if (!r) return Promise.resolve();
    return r.ref(DB_PATH_PINS).set(currentPinMap).catch(() => {});
  }

  function openPinPrompt(owner) {
    currentOwner = owner;
    const modal = document.getElementById("wishBookModal");
    const isOwnerBook = currentWho === owner;

    if (isOwnerBook && !currentPinMap[owner]) {
      // صاحب الكتاب أول مرة -> يعمل رقم سري
      modal.innerHTML = `
        <div class="wish-pin-box">
          <h3>${owner === "Ahmed" ? "كتاب أحمد" : "كتاب نيجار"}</h3>
          <p>اعمل رقم سري (4 أرقام) لكتابك، هيتحفظ ومحدش يقدر يفتحه غيرك.</p>
          <input id="wishNewPinInput" class="wish-pin-input" type="password" inputmode="numeric" maxlength="4" placeholder="••••" />
          <div id="wishPinError" class="wish-pin-error"></div>
          <button type="button" id="wishCreatePinBtn" class="wish-pin-btn">حفظ الرقم السري</button>
          <button type="button" id="wishClosePinBtn" class="wish-close-btn">إغلاق</button>
        </div>
      `;
      showOverlay();
      document.getElementById("wishClosePinBtn").onclick = hideOverlay;
      document.getElementById("wishCreatePinBtn").onclick = () => {
        const v = (document.getElementById("wishNewPinInput").value || "").trim();
        const err = document.getElementById("wishPinError");
        if (!/^\d{4}$/.test(v)) { err.innerText = "اكتب 4 أرقام بالظبط"; return; }
        currentPinMap[owner] = v;
        savePinMapToFirebase().then(() => {
          openWishBookPages(owner, true);
        });
      };
      return;
    }

    // غير صاحب الكتاب أو صاحب الكتاب رجع -> يطلب الرقم السري
    modal.innerHTML = `
      <div class="wish-pin-box">
        <h3>${owner === "Ahmed" ? "كتاب أحمد" : "كتاب نيجار"}</h3>
        <p>${isOwnerBook ? "ادخل رقمك السري لفتح كتابك." : "عشان تشوف كتاب التاني، ادخل الرقم السري بتاعه."}</p>
        <input id="wishPinInput" class="wish-pin-input" type="password" inputmode="numeric" maxlength="4" placeholder="••••" />
        <div id="wishPinError" class="wish-pin-error"></div>
        <button type="button" id="wishVerifyPinBtn" class="wish-pin-btn">فتح الكتاب</button>
        <button type="button" id="wishClosePinBtn" class="wish-close-btn">إغلاق</button>
      </div>
    `;
    showOverlay();
    document.getElementById("wishClosePinBtn").onclick = hideOverlay;
    document.getElementById("wishVerifyPinBtn").onclick = () => {
      const v = (document.getElementById("wishPinInput").value || "").trim();
      const err = document.getElementById("wishPinError");
      const expected = currentPinMap[owner];
      if (!/^\d{4}$/.test(v)) { err.innerText = "اكتب 4 أرقام"; return; }
      if (v === expected) {
        openWishBookPages(owner, isOwnerBook);
      } else {
        err.innerText = "الرقم السري غلط";
        if (!isOwnerBook) {
          logWrongAttempt(owner);
        }
      }
    };
  }

  function logWrongAttempt(owner) {
    const r = db();
    if (!r) return;
    const now = Date.now();
    const ref = r.ref(`${DB_PATH_ATTEMPTS}/${owner}`);
    ref.once("value").then((snap) => {
      const val = snap.val() || { count: 0 };
      const newCount = (Number(val.count) || 0) + 1;
      ref.set({
        count: newCount,
        lastAttemptAt: now,
        lastAttemptLabel: formatCairoTimestamp(new Date(now)),
        notifiedOwner: newCount >= MAX_WRONG_ATTEMPTS
      }).catch(() => {});
      if (newCount >= MAX_WRONG_ATTEMPTS) {
        // إشعار داخل الموقع
        try {
          logVaultStep("wishbook_wrong_pin", `عدد المحاولات الخاطئة على كتاب ${owner}: ${newCount}`);
        } catch (_) {}
      }
    }).catch(() => {});
  }

  function openWishBookPages(owner, editable) {
    currentOwner = owner;
    currentPage = 0;
    isOwner = Boolean(editable);
    renderWishBookPage();
  }

  function renderWishBookPage() {
    const modal = document.getElementById("wishBookModal");
    const r = db();
    const pageRef = r ? r.ref(`${DB_PATH_PAGES}/${currentOwner}/${currentPage}`) : null;

    modal.innerHTML = `
      <h3>${currentOwner === "Ahmed" ? "أمنيات أحمد" : "أمنيات نيجار"}</h3>
      <div class="wish-page-counter" id="wishPageCounter">صفحة 1 من ${TOTAL_PAGES}</div>
      <div class="wish-page-view">
        <textarea id="wishPageTextarea" class="wish-page-textarea" ${isOwner ? "" : "disabled"} placeholder="${isOwner ? "اكتب أمنيتك هنا..." : ""}"></textarea>
      </div>
      ${!isOwner ? `<div class="wish-page-readonly-note">أنت بتقرأ كتاب ${currentOwner === "Ahmed" ? "أحمد" : "نيجار"} (قراءة فقط)</div>` : ``}
      <div class="wish-status-msg" id="wishStatusMsg"></div>
      <div class="wish-nav-row">
        <button type="button" class="wish-nav-btn" id="wishPrevPageBtn">◀ السابق</button>
        <button type="button" class="wish-nav-btn" id="wishNextPageBtn">التالي ▶</button>
      </div>
      ${isOwner ? `<button type="button" class="wish-save-btn" id="wishSaveBtn">حفظ الأمنية</button>` : ``}
      <button type="button" class="wish-close-btn" id="wishCloseBookBtn">إغلاق الكتاب</button>
    `;
    showOverlay();

    const ta = document.getElementById("wishPageTextarea");
    const counter = document.getElementById("wishPageCounter");
    const statusEl = document.getElementById("wishStatusMsg");
    const prevBtn = document.getElementById("wishPrevPageBtn");
    const nextBtn = document.getElementById("wishNextPageBtn");
    const saveBtn = document.getElementById("wishSaveBtn");
    const closeBtn = document.getElementById("wishCloseBookBtn");

    if (pageRef) {
      pageRef.once("value").then((snap) => {
        const txt = (snap.val() && snap.val().text) || "";
        ta.value = txt;
      }).catch(() => {});
    }

    const updateButtons = () => {
      prevBtn.disabled = currentPage <= 0;
      nextBtn.disabled = currentPage >= TOTAL_PAGES - 1;
      if (counter) counter.innerText = `صفحة ${currentPage + 1} من ${TOTAL_PAGES}`;
    };
    updateButtons();

    prevBtn.onclick = () => {
      if (currentPage > 0) { currentPage--; renderWishBookPage(); }
    };
    nextBtn.onclick = () => {
      if (currentPage < TOTAL_PAGES - 1) { currentPage++; renderWishBookPage(); }
    };

    if (saveBtn) {
      saveBtn.onclick = () => {
        const r2 = db();
        if (!r2) { statusEl.innerText = "تعذر الحفظ الآن"; return; }
        const txt = (ta.value || "").trim();
        if (!txt) { statusEl.innerText = "اكتب أمنيتك الأول"; return; }
        r2.ref(`${DB_PATH_PAGES}/${currentOwner}/${currentPage}`).set({
          text: txt,
          updatedAt: Date.now(),
          updatedLabel: formatCairoTimestamp(new Date())
        }).then(() => {
          statusEl.innerText = "تم حفظ الأمنية ♾️❤️";
          setTimeout(() => { statusEl.innerText = ""; }, 1800);
        }).catch(() => {
          statusEl.innerText = "تعذر الحفظ الآن";
        });
      };
    }

    closeBtn.onclick = hideOverlay;

    // Swipe بسيط
    let sx = 0;
    const view = modal.querySelector(".wish-page-view");
    if (view) {
      view.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
      view.addEventListener("touchend", (e) => {
        const dx = (e.changedTouches[0].clientX || 0) - sx;
        if (Math.abs(dx) > 50) {
          if (dx < 0 && currentPage < TOTAL_PAGES - 1) { currentPage++; renderWishBookPage(); }
          else if (dx > 0 && currentPage > 0) { currentPage--; renderWishBookPage(); }
        }
      }, { passive: true });
    }
  }

  function bindWhoPicker() {
    document.querySelectorAll("#wishesWhoPicker .who-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentWho = btn.dataset.who || "";
        try { localStorage.setItem(LOCAL_WHO_KEY, currentWho); } catch (_) {}
        renderWhoPickerActive();
      });
    });
    renderWhoPickerActive();
  }

  function bindBookCovers() {
    document.querySelectorAll(".book-cover-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const owner = btn.dataset.owner;
        if (!currentWho) {
          alert("اختار الأول: أنا أحمد ولا أنا نيجار؟");
          return;
        }
        loadPinMapFromFirebase().then(() => openPinPrompt(owner));
      });
    });
  }

  window.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("wishesBooksSection")) return;
    bindWhoPicker();
    bindBookCovers();
    loadPinMapFromFirebase();
  });
})();
