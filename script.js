/* ==========================================================================
   FASSKAT — FULL INTERACTIVE APPLICATION LOGIC (VANILLA JS ES6+)
   ========================================================================== */

(() => {
  "use strict";

  // ------------------------------------------------------------------------
  // 1. БАЗА ДАННЫХ КОНТЕНТА: РОВНО 10 ПОЛНОЦЕННЫХ ВИДЕО + 20 SHORTS
  // ------------------------------------------------------------------------
  const CHANNELS = {
    techlab: {
      id: "techlab",
      name: "ТехноЛаб RU",
      handle: "@tehnolab_ru",
      subscribers: "1,48 млн подписчиков",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80",
      verified: true
    },
    cosmos: {
      id: "cosmos",
      name: "Горизонт Космоса",
      handle: "@cosmos_horizon",
      subscribers: "2,15 млн подписчиков",
      avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=120&q=80",
      verified: true
    },
    nomad: {
      id: "nomad",
      name: "Дикая Тропа 4K",
      handle: "@wild_trail_4k",
      subscribers: "890 тыс. подписчиков",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
      verified: true
    },
    cyberplay: {
      id: "cyberplay",
      name: "CyberPlay Arena",
      handle: "@cyberplay_gg",
      subscribers: "3,40 млн подписчиков",
      avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=120&q=80",
      verified: true
    },
    chef: {
      id: "chef",
      name: "Кухня без границ",
      handle: "@chef_nomad",
      subscribers: "640 тыс. подписчиков",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
      verified: false
    },
    synthwave: {
      id: "synthwave",
      name: "NightDrive Audio",
      handle: "@nightdrive_fm",
      subscribers: "1,12 млн подписчиков",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
      verified: true
    }
  };

  // Надёжные демонстрационные видеопотоки HTML5 MP4
  const SAMPLE_STREAMS = [
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
  ];

  // РОВНО 10 ПОЛНОЦЕННЫХ ВИДЕОРОЛИКОВ
  const VIDEOS = [
    {
      id: "v1",
      title: "Как устроены квантовые процессоры нового поколения: полный разбор архитектуры 2026",
      channelId: "techlab",
      views: "482 тыс. просмотров",
      publishedAt: "2 дня назад",
      duration: "18:42",
      category: "Технологии",
      likesCount: 24500,
      thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
      videoUrl: SAMPLE_STREAMS[0],
      description: "В этом выпуске мы подробно разбираем архитектуру современных сверхпроводящих кубитов, системы криогенного охлаждения до 15 милликельвинов и реальные задачи, которые квантовые вычислители уже решают быстрее классических суперкомпьютеров.\n\nТаймкоды:\n00:00 Вступление\n03:15 Физика суперпозиции простыми словами\n09:40 Охлаждение и защита от декогеренции\n14:20 Будущее криптографии и ИИ",
      comments: [
        { author: "Дмитрий Соколов", date: "1 день назад", text: "Наконец-то объяснение без воды и с нормальными схемами! Спасибо за труд.", likes: 318 },
        { author: "Elena_Dev", date: "2 дня назад", text: "Момент с криостатом на 9-й минуте просто космос.", likes: 94 }
      ]
    },
    {
      id: "v2",
      title: "Путешествие через всю Исландию за 10 дней: ледники, гейзеры и чёрные пляжи в 4K HDR",
      channelId: "nomad",
      views: "1,2 млн просмотров",
      publishedAt: "1 неделю назад",
      duration: "24:15",
      category: "Путешествия",
      likesCount: 68100,
      thumbnail: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=800&q=80",
      videoUrl: SAMPLE_STREAMS[1],
      description: "Большой документальный фильм о нашем маршруте по кольцевой дороге Исландии. Снимали на полнокадровые камеры и FPV-дроны в самых труднодоступных точках острова.\n\nЛокации из видео: Скоугафосс, Рейнисфьяра, ледниковая лагуна Йёкюльсаурлоун.",
      comments: [
        { author: "Максим Ветров", date: "5 дней назад", text: "Картинка невероятная, будто сам побывал у водопада!", likes: 540 }
      ]
    },
    {
      id: "v3",
      title: "Что скрывает обратная сторона Луны? Новые снимки орбитальных станций",
      channelId: "cosmos",
      views: "915 тыс. просмотров",
      publishedAt: "4 дня назад",
      duration: "15:08",
      category: "Наука",
      likesCount: 41200,
      thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
      videoUrl: SAMPLE_STREAMS[7],
      description: "Почему рельеф обратной стороны Луны так сильно отличается от видимого полушария? Анализируем свежие данные спектрального картографирования бассейна Южный полюс — Эйткен и перспективы строительства лунных радиотелескопов.",
      comments: [
        { author: "Астроном Любитель", date: "3 дня назад", text: "Лучший научно-популярный канал на FASSKAT!", likes: 215 }
      ]
    },
    {
      id: "v4",
      title: "Эволюция графики в играх: от первых полигонов до фотореалистичной трассировки пути",
      channelId: "cyberplay",
      views: "630 тыс. просмотров",
      publishedAt: "6 дней назад",
      duration: "21:34",
      category: "Видеоигры",
      likesCount: 33400,
      thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
      videoUrl: SAMPLE_STREAMS[2],
      description: "Сравниваем технологии рендеринга последних 30 лет: текстурирование, шейдеры, глобальное освещение в реальном времени и нейросетевую реконструкцию кадров.",
      comments: [
        { author: "PixelHunter", date: "4 дня назад", text: "Сравнение шейдеров воды в 2004 и 2026 годах прямо ностальгию вызвало.", likes: 187 }
      ]
    },
    {
      id: "v5",
      title: "Ночной мегаполис под ретро-синтвейв — 1 час атмосферной музыки для работы и кода",
      channelId: "synthwave",
      views: "2,4 млн просмотров",
      publishedAt: "3 недели назад",
      duration: "58:10",
      category: "Музыка",
      likesCount: 92000,
      thumbnail: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
      videoUrl: SAMPLE_STREAMS[3],
      description: "Авторский микс аналоговых синтезаторов, глубокого баса и эмбиента. Идеально подходит для ночного программирования, дизайна и концентрации.",
      comments: [
        { author: "Frontend Ninja", date: "2 недели назад", text: "Пишу под этот микс свой новый пет-проект, фокус 100%.", likes: 612 }
      ]
    },
    {
      id: "v6",
      title: "Секреты идеального стейка на открытом огне: температура, выдержка и специи",
      channelId: "chef",
      views: "310 тыс. просмотров",
      publishedAt: "5 дней назад",
      duration: "12:49",
      category: "Кулинария",
      likesCount: 18900,
      thumbnail: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
      videoUrl: SAMPLE_STREAMS[4],
      description: "Пошаговое руководство по приготовлению рибая степени прожарки Medium Rare на углях. Разбираем реакцию Майяра и правильный отдых мяса.",
      comments: [
        { author: "Игорь К.", date: "3 дня назад", text: "Повторил по вашему рецепту на выходных — получилось как в лучшем стейк-хаусе!", likes: 74 }
      ]
    },
    {
      id: "v7",
      title: "Тест-драйв электрокара в условиях крайнего Севера при -38°C: реальный запас хода",
      channelId: "techlab",
      views: "780 тыс. просмотров",
      publishedAt: "1 день назад",
      duration: "19:55",
      category: "В тренде",
      likesCount: 49300,
      thumbnail: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80",
      videoUrl: SAMPLE_STREAMS[6],
      description: "Экстремальный зимний эксперимент: проверяем, сколько процентов заряда теряет батарея за ночь на морозе и как работает тепловой насос на трассе.",
      comments: [
        { author: "Северный Водитель", date: "14 часов назад", text: "Вот это честный тест без маркетинговых сказок!", likes: 405 }
      ]
    },
    {
      id: "v8",
      title: "Как строились мегасооружения древности: инженерный взгляд без мифов",
      channelId: "cosmos",
      views: "1,5 млн просмотров",
      publishedAt: "2 недели назад",
      duration: "27:19",
      category: "Наука",
      likesCount: 73800,
      thumbnail: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=800&q=80",
      videoUrl: SAMPLE_STREAMS[8],
      description: "Экспериментальная археология и расчёты сопротивления материалов: как древние инженеры перемещали многотонные блоки и добивались миллиметровой точности.",
      comments: [
        { author: "Архитектор СПб", date: "1 неделю назад", text: "Очень грамотный разбор рычагов и противовесов.", likes: 289 }
      ]
    },
    {
      id: "v9",
      title: "Сборка минималистичного рабочего места разработчика 2026: свет, звук и эргономика",
      channelId: "techlab",
      views: "540 тыс. просмотров",
      publishedAt: "3 дня назад",
      duration: "14:22",
      category: "В тренде",
      likesCount: 36700,
      thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
      videoUrl: SAMPLE_STREAMS[5],
      description: "Полный апгрейд студийного стола: кастомная механическая клавиатура, 5K-монитор, скрытый кабель-менеджмент и настройка фонового освещения.",
      comments: [
        { author: "UI_Crafter", date: "2 дня назад", text: "Кабель-менеджмент под столешницей — произведение искусства.", likes: 142 }
      ]
    },
    {
      id: "v10",
      title: "Затерянные озёра Алтая: экспедиция на внедорожниках к подножию Белухи",
      channelId: "nomad",
      views: "412 тыс. просмотров",
      publishedAt: "5 дней назад",
      duration: "22:07",
      category: "Путешествия",
      likesCount: 29100,
      thumbnail: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
      videoUrl: SAMPLE_STREAMS[9],
      description: "Пять дней без связи среди горных перевалов, бирюзовых рек и альпийских лугов. Показываем маршрут, снаряжение и невероятные рассветы.",
      comments: [
        { author: "Ольга Морозова", date: "4 дня назад", text: "Алтай в вашем объективе выглядит волшебно!", likes: 163 }
      ]
    }
  ];

  // РОВНО 20 ВЕРТИКАЛЬНЫХ SHORTS
  const SHORTS_DATA = [
    { id: "s1", title: "Когда код скомпилировался с первого раза без единого варнинга #dev #coding", channelId: "techlab", views: "1,8 млн просмотров", likesCount: 142000, thumb: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[0] },
    { id: "s2", title: "Рассвет над облаками на высоте 4200 метров #travel #mountains", channelId: "nomad", views: "940 тыс. просмотров", likesCount: 87400, thumb: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[1] },
    { id: "s3", title: "Реальный масштаб Юпитера по сравнению с Землёй за 15 секунд #space", channelId: "cosmos", views: "2,3 млн просмотров", likesCount: 210000, thumb: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[2] },
    { id: "s4", title: "Идеальная подача десерта за 10 секунд от шеф-повара #food #chef", channelId: "chef", views: "510 тыс. просмотров", likesCount: 43200, thumb: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[3] },
    { id: "s5", title: "Таймлапс ночного Токио под киберпанк-бит #night #city", channelId: "synthwave", views: "1,1 млн просмотров", likesCount: 95000, thumb: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[4] },
    { id: "s6", title: "Секретная фишка механической клавиатуры, о которой мало кто знает #tech", channelId: "techlab", views: "670 тыс. просмотров", likesCount: 52100, thumb: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[5] },
    { id: "s7", title: "Прыжок в ледяное горное озеро после похода #adventure", channelId: "nomad", views: "780 тыс. просмотров", likesCount: 64000, thumb: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[6] },
    { id: "s8", title: "Самый быстрый спидран в истории турнира #gaming #cyberplay", channelId: "cyberplay", views: "1,5 млн просмотров", likesCount: 128000, thumb: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[7] },
    { id: "s9", title: "Как звучит чёрная дыра в радиодиапазоне #cosmos #science", channelId: "cosmos", views: "3,1 млн просмотров", likesCount: 295000, thumb: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[8] },
    { id: "s10", title: "Хрустящий багет за 3 простых шага дома #bakery #cooking", channelId: "chef", views: "420 тыс. просмотров", likesCount: 31800, thumb: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[9] },
    { id: "s11", title: "Неоновый дрифт по ночному серпантину #cars #synthwave", channelId: "synthwave", views: "1,9 млн просмотров", likesCount: 164000, thumb: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[0] },
    { id: "s12", title: "Что внутри складного смартфона после года использования? #gadgets", channelId: "techlab", views: "860 тыс. просмотров", likesCount: 71200, thumb: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[1] },
    { id: "s13", title: "Северное сияние в прямом эфире: невероятные цвета неба #aurora", channelId: "nomad", views: "2,6 млн просмотров", likesCount: 240000, thumb: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[2] },
    { id: "s14", title: "3 настройки монитора, которые спасут ваши глаза при работе #setup", channelId: "techlab", views: "590 тыс. просмотров", likesCount: 48900, thumb: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[3] },
    { id: "s15", title: "Реакция команды на победу в финале чемпионата #esports", channelId: "cyberplay", views: "1,2 млн просмотров", likesCount: 109000, thumb: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[4] },
    { id: "s16", title: "Почему небо на Марсе на закате голубое? #mars #nasa", channelId: "cosmos", views: "1,4 млн просмотров", likesCount: 133000, thumb: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[5] },
    { id: "s17", title: "Утренний эспрессо с идеальной пенкой крема #coffee #barista", channelId: "chef", views: "380 тыс. просмотров", likesCount: 27500, thumb: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[6] },
    { id: "s18", title: "Дождь за окном и лоу-фай аккорды на виниле #lofi #chill", channelId: "synthwave", views: "990 тыс. просмотров", likesCount: 88100, thumb: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[7] },
    { id: "s19", title: "Полет на FPV-дроне сквозь узкое ущелье #fpv #drone", channelId: "nomad", views: "1,7 млн просмотров", likesCount: 151000, thumb: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[8] },
    { id: "s20", title: "Как нейросети реставрируют старую киноплёнку 1920-х годов #ai #tech", channelId: "techlab", views: "2,0 млн просмотров", likesCount: 185000, thumb: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=450&q=80", videoUrl: SAMPLE_STREAMS[9] }
  ];

  const CATEGORIES = [
    "Все",
    "В тренде",
    "Технологии",
    "Наука",
    "Путешествия",
    "Видеоигры",
    "Музыка",
    "Кулинария",
    "Недавно опубликованные",
    "Просмотрено"
  ];

  // ------------------------------------------------------------------------
  // 2. СОСТОЯНИЕ ПРИЛОЖЕНИЯ И LOCALSTORAGE
  // ------------------------------------------------------------------------
  const STORAGE_KEY = "fasskat_state_v1";

  const defaultState = {
    theme: "dark",
    subscriptions: ["techlab", "cosmos"],
    likedVideos: [],
    dislikedVideos: [],
    savedVideos: [],
    history: [],
    likedShorts: [],
    dislikedShorts: [],
    userComments: {},      // { videoId: [ { author, date, text, likes } ] }
    shortComments: {},     // { shortId: [ { author, date, text } ] }
    hiddenVideos: [],
    notificationsRead: false
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      return { ...defaultState, ...JSON.parse(raw) };
    } catch (e) {
      return { ...defaultState };
    }
  }

  let appState = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (e) {
      // Игнорируем переполнение хранилища в приватном режиме
    }
  }

  let currentView = "home"; // 'home' | 'watch' | 'shorts'
  let currentNavTab = "home"; // 'home' | 'subscriptions' | 'history' | 'saved' | 'liked'
  let activeCategory = "Все";
  let searchQuery = "";
  let currentVideoId = "v1";
  let currentShortIndex = 0;
  let contextTargetVideoId = null;

  // ------------------------------------------------------------------------
  // 3. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
  // ------------------------------------------------------------------------
  function formatCompactNumber(num) {
    if (num >= 1000000) return (num / 1000000).toFixed(1).replace(".", ",") + " млн";
    if (num >= 1000) return Math.round(num / 1000) + " тыс.";
    return String(num);
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("ytToast");
    toast.textContent = message;
    toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add("hidden");
    }, 3000);
  }

  // ------------------------------------------------------------------------
  // 4. ТЕМА ОФОРМЛЕНИЯ (СВЕТЛАЯ / ТЁМНАЯ)
  // ------------------------------------------------------------------------
  function applyTheme(theme) {
    appState.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    const label = document.getElementById("themeLabel");
    if (label) {
      label.textContent = theme === "dark" ? "Тема: Тёмная" : "Тема: Светлая";
    }
    saveState();
  }

  // ------------------------------------------------------------------------
  // 5. НАВИГАЦИЯ И САЙДБАР
  // ------------------------------------------------------------------------
  function renderSidebarSubscriptions() {
    const container = document.getElementById("sidebarSubscriptionsList");
    if (!container) return;
    if (appState.subscriptions.length === 0) {
      container.innerHTML = `<div style="padding: 8px 12px; font-size: 13px; color: var(--yt-spec-text-secondary);">Нет активных подписок</div>`;
      return;
    }

    container.innerHTML = appState.subscriptions
      .map((chId) => {
        const ch = CHANNELS[chId];
        if (!ch) return "";
        return `
          <button class="guide-item" data-channel-filter="${ch.id}">
            <img src="${ch.avatar}" alt="${ch.name}" class="guide-sub-avatar" />
            <span class="guide-sub-name">${ch.name}</span>
            <span class="guide-live-dot"></span>
          </button>
        `;
      })
      .join("");

    container.querySelectorAll("[data-channel-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = CHANNELS[btn.dataset.channelFilter];
        searchQuery = ch.name;
        document.getElementById("searchInput").value = ch.name;
        switchView("home");
        renderHomeFeed();
        closeWatchDrawer();
      });
    });
  }

  function updateNavHighlight() {
    document.querySelectorAll(".guide-item[data-nav], .mini-guide-item[data-nav]").forEach((el) => {
      const target = el.dataset.nav;
      const isActive =
        (currentView === "shorts" && target === "shorts") ||
        (currentView === "home" && target === currentNavTab);
      el.classList.toggle("active", isActive);
    });
  }

  function closeWatchDrawer() {
    document.body.classList.remove("drawer-open");
    document.getElementById("sidebarBackdrop").classList.add("hidden");
  }

  function switchView(viewName, options = {}) {
    currentView = viewName;
    const homeView = document.getElementById("homeView");
    const watchView = document.getElementById("watchView");
    const shortsView = document.getElementById("shortsView");
    const mainPlayer = document.getElementById("mainVideoPlayer");
    const shortVideo = document.getElementById("shortVideoEl");

    homeView.classList.add("hidden");
    watchView.classList.add("hidden");
    shortsView.classList.add("hidden");

    if (viewName !== "watch" && mainPlayer) {
      mainPlayer.pause();
    }
    if (viewName !== "shorts" && shortVideo) {
      shortVideo.pause();
    }

    if (viewName === "home") {
      document.body.classList.remove("watch-mode");
      closeWatchDrawer();
      homeView.classList.remove("hidden");
      renderHomeFeed();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (viewName === "watch") {
      document.body.classList.add("watch-mode");
      closeWatchDrawer();
      watchView.classList.remove("hidden");
      openVideoWatch(options.videoId || currentVideoId);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (viewName === "shorts") {
      document.body.classList.remove("watch-mode");
      closeWatchDrawer();
      shortsView.classList.remove("hidden");
      if (typeof options.shortIndex === "number") {
        currentShortIndex = options.shortIndex;
      }
      loadShortAt(currentShortIndex, true);
    }

    updateNavHighlight();
  }

  // ------------------------------------------------------------------------
  // 6. ГЛАВНАЯ СТРАНИЦА: КАТЕГОРИИ, СЕТКА 10 ВИДЕО И ПОЛКА SHORTS
  // ------------------------------------------------------------------------
  function renderCategoryChips() {
    const bar = document.getElementById("chipsBar");
    bar.innerHTML = CATEGORIES.map(
      (cat) => `
      <button class="filter-chip ${cat === activeCategory ? "active" : ""}" data-cat="${cat}">
        ${cat}
      </button>
    `
    ).join("");

    bar.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        activeCategory = chip.dataset.cat;
        currentNavTab = "home";
        renderCategoryChips();
        renderHomeFeed();
        updateNavHighlight();
      });
    });
  }

  function getFilteredVideos() {
    let list = VIDEOS.filter((v) => !appState.hiddenVideos.includes(v.id));

    if (currentNavTab === "subscriptions") {
      list = list.filter((v) => appState.subscriptions.includes(v.channelId));
    } else if (currentNavTab === "history") {
      list = appState.history
        .map((id) => VIDEOS.find((v) => v.id === id))
        .filter(Boolean);
    } else if (currentNavTab === "saved") {
      list = list.filter((v) => appState.savedVideos.includes(v.id));
    } else if (currentNavTab === "liked") {
      list = list.filter((v) => appState.likedVideos.includes(v.id));
    } else if (activeCategory !== "Все") {
      if (activeCategory === "Просмотрено") {
        list = list.filter((v) => appState.history.includes(v.id));
      } else if (activeCategory === "Недавно опубликованные") {
        list = [...list].reverse();
      } else {
        list = list.filter((v) => v.category === activeCategory);
      }
    }

    if (searchQuery.trim() !== "") {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter((v) => {
        const ch = CHANNELS[v.channelId];
        return (
          v.title.toLowerCase().includes(q) ||
          v.category.toLowerCase().includes(q) ||
          (ch && ch.name.toLowerCase().includes(q))
        );
      });
    }

    return list;
  }

  function renderHomeFeed() {
    const grid = document.getElementById("mainVideoGrid");
    const statusBar = document.getElementById("feedStatusBar");
    const statusText = document.getElementById("feedStatusText");
    const shortsShelf = document.getElementById("homeShortsShelf");

    const videos = getFilteredVideos();

    // Показываем статус-бар при активном фильтре или вкладке
    const tabNames = {
      subscriptions: "Видео с каналов, на которые вы подписаны",
      history: "История просмотра",
      saved: "Плейлист «Смотреть позже»",
      liked: "Понравившиеся видео"
    };

    if (searchQuery.trim() !== "" || currentNavTab !== "home") {
      statusBar.classList.remove("hidden");
      statusText.textContent =
        searchQuery.trim() !== ""
          ? `Результаты поиска по запросу «${searchQuery}»: ${videos.length}`
          : `${tabNames[currentNavTab]} (${videos.length})`;
      shortsShelf.classList.add("hidden");
    } else {
      statusBar.classList.add("hidden");
      shortsShelf.classList.remove("hidden");
    }

    if (videos.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 64px 16px; color: var(--yt-spec-text-secondary);">
          <h3 style="font-size: 18px; color: var(--yt-spec-text-primary); margin-bottom: 8px;">Видео не найдены</h3>
          <p>Попробуйте изменить поисковый запрос или выбрать другую категорию.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = videos
      .map((video) => {
        const channel = CHANNELS[video.channelId];
        return `
          <article class="video-card" data-video-id="${video.id}">
            <div class="thumbnail-wrapper">
              <img src="${video.thumbnail}" alt="${video.title}" class="thumbnail-img" loading="lazy" />
              <span class="duration-badge">${video.duration}</span>
            </div>
            <div class="video-details">
              <img src="${channel.avatar}" alt="${channel.name}" class="channel-avatar" />
              <div class="video-meta">
                <h3 class="video-title" title="${video.title}">${video.title}</h3>
                <div class="video-channel-row">
                  <span>${channel.name}</span>
                  ${
                    channel.verified
                      ? `<svg viewBox="0 0 24 24" class="verified-badge"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zM9.8 17.3l-4.2-4.1L7 11.8l2.8 2.7L17 7.4l1.4 1.4-8.6 8.5z"></path></svg>`
                      : ""
                  }
                </div>
                <div class="video-stats-row">${video.views} · ${video.publishedAt}</div>
              </div>
              <button class="card-menu-btn" data-menu-video="${video.id}" title="Ещё">
                <svg viewBox="0 0 24 24" class="yt-icon"><path d="M12 16.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5-1.5-.67-1.5-1.5.67-1.5 1.5-1.5zM10.5 12c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5-.67-1.5-1.5-1.5-1.5.67-1.5 1.5zm0-6c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5-.67-1.5-1.5-1.5-1.5.67-1.5 1.5z"></path></svg>
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    // Клики по карточкам видео
    grid.querySelectorAll(".video-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest(".card-menu-btn")) return;
        switchView("watch", { videoId: card.dataset.videoId });
      });
    });

    // Контекстное меню (три точки)
    grid.querySelectorAll(".card-menu-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openCardContextMenu(btn, btn.dataset.menuVideo);
      });
    });
  }

  function renderHomeShortsShelf() {
    const row = document.getElementById("homeShortsRow");
    // Показываем первые 6 Shorts на главной полке, по клику открывается весь плеер из 20 роликов
    row.innerHTML = SHORTS_DATA.slice(0, 6)
      .map(
        (sh, idx) => `
        <div class="home-short-card" data-short-idx="${idx}">
          <div class="home-short-thumb">
            <img src="${sh.thumb}" alt="${sh.title}" loading="lazy" />
          </div>
          <div class="home-short-title">${sh.title}</div>
          <div class="home-short-views">${sh.views}</div>
        </div>
      `
      )
      .join("");

    row.querySelectorAll(".home-short-card").forEach((card) => {
      card.addEventListener("click", () => {
        switchView("shorts", { shortIndex: Number(card.dataset.shortIdx) });
      });
    });
  }

  // ------------------------------------------------------------------------
  // 7. СТРАНИЦА ПРОСМОТРА (WATCH PAGE) + КАСТОМНЫЙ ВИДЕОПЛЕЕР
  // ------------------------------------------------------------------------
  function openVideoWatch(videoId) {
    const video = VIDEOS.find((v) => v.id === videoId) || VIDEOS[0];
    currentVideoId = video.id;
    const channel = CHANNELS[video.channelId];

    // Записываем в историю
    appState.history = [video.id, ...appState.history.filter((id) => id !== video.id)];
    saveState();

    // Настраиваем HTML5 видеоплеер
    const player = document.getElementById("mainVideoPlayer");
    const container = document.getElementById("playerContainer");
    player.src = video.videoUrl;
    player.poster = video.thumbnail;
    player.play().catch(() => {
      container.classList.add("paused");
    });

    // Заполняем метаданные
    document.getElementById("watchTitle").textContent = video.title;
    document.getElementById("watchChannelAvatar").src = channel.avatar;
    document.getElementById("watchChannelName").textContent = channel.name;
    document.getElementById("watchSubCount").textContent = channel.subscribers;
    document.getElementById("watchStats").textContent = `${video.views} · ${video.publishedAt} · #${video.category}`;

    const descEl = document.getElementById("watchDescriptionText");
    descEl.textContent = video.description;
    descEl.classList.add("collapsed");
    document.getElementById("descToggleBtn").textContent = "Ещё";

    updateWatchButtonsState();
    renderComments(video);
    renderRelatedVideos(video.id);
  }

  function updateWatchButtonsState() {
    const video = VIDEOS.find((v) => v.id === currentVideoId);
    if (!video) return;

    // Подписка
    const subBtn = document.getElementById("watchSubscribeBtn");
    const isSub = appState.subscriptions.includes(video.channelId);
    subBtn.textContent = isSub ? "Вы подписаны" : "Подписаться";
    subBtn.classList.toggle("subscribed", isSub);

    // Лайк / Дизлайк
    const likeBtn = document.getElementById("watchLikeBtn");
    const dislikeBtn = document.getElementById("watchDislikeBtn");
    const isLiked = appState.likedVideos.includes(video.id);
    const isDisliked = appState.dislikedVideos.includes(video.id);

    likeBtn.classList.toggle("active", isLiked);
    dislikeBtn.classList.toggle("active", isDisliked);
    document.getElementById("watchLikeCount").textContent = formatCompactNumber(
      video.likesCount + (isLiked ? 1 : 0)
    );

    // Сохранить
    const saveBtn = document.getElementById("watchSaveBtn");
    const isSaved = appState.savedVideos.includes(video.id);
    saveBtn.classList.toggle("active", isSaved);
    document.getElementById("watchSaveText").textContent = isSaved ? "Сохранено" : "Сохранить";
  }

  function renderComments(video) {
    const userList = appState.userComments[video.id] || [];
    const allComments = [...userList, ...video.comments];

    document.getElementById("commentsCountHeader").textContent = `${allComments.length} комментариев`;
    const listEl = document.getElementById("commentsList");

    listEl.innerHTML = allComments
      .map(
        (c) => `
        <div class="comment-item">
          <div class="comment-avatar">${c.author.charAt(0).toUpperCase()}</div>
          <div class="comment-body">
            <div class="comment-author-line">
              <span class="comment-author">@${c.author.replace(/\s+/g, "_").toLowerCase()}</span>
              <span class="comment-date">${c.date}</span>
            </div>
            <div class="comment-text">${escapeHtml(c.text)}</div>
            <div class="comment-actions">
              <button class="comment-like-btn" onclick="this.classList.toggle('active'); this.querySelector('span').textContent = Number(this.querySelector('span').textContent) + (this.classList.contains('active') ? 1 : -1)">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M18.77 11h-4.23l1.52-4.94C16.38 5.03 15.54 4 14.38 4c-.58 0-1.14.24-1.52.65L7 11H3v10h14.43c1.06 0 1.98-.67 2.19-1.61l1.34-6C21.23 12.15 20.18 11 18.77 11zM7 20H4v-8h3v8zm12.98-6.83l-1.34 6c-.1.48-.56.83-1.21.83H8v-8.61l5.6-6.06c.19-.21.48-.33.78-.33.26 0 .5.11.63.3.07.1.15.26.09.47l-1.52 4.94-.4 1.29h5.59c.41 0 .8.17 1.03.46.12.15.25.4.18.71z"/></svg>
                <span>${c.likes || 0}</span>
              </button>
            </div>
          </div>
        </div>
      `
      )
      .join("");
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderRelatedVideos(activeId) {
    const container = document.getElementById("watchRelatedList");
    const related = VIDEOS.filter((v) => v.id !== activeId);

    container.innerHTML = related
      .map((v) => {
        const ch = CHANNELS[v.channelId];
        return `
          <div class="related-card" data-rel-id="${v.id}">
            <div class="related-thumb-wrap">
              <img src="${v.thumbnail}" alt="${v.title}" loading="lazy" />
              <span class="duration-badge">${v.duration}</span>
            </div>
            <div class="related-info">
              <div class="related-title">${v.title}</div>
              <div class="related-channel">${ch.name}</div>
              <div class="related-stats">${v.views} · ${v.publishedAt}</div>
            </div>
          </div>
        `;
      })
      .join("");

    container.querySelectorAll(".related-card").forEach((card) => {
      card.addEventListener("click", () => {
        openVideoWatch(card.dataset.relId);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function initCustomPlayerControls() {
    const player = document.getElementById("mainVideoPlayer");
    const container = document.getElementById("playerContainer");
    const playPauseBtn = document.getElementById("playPauseBtn");
    const playPauseIcon = document.getElementById("playPauseIcon");
    const progressBar = document.getElementById("progressBarContainer");
    const progressPlayed = document.getElementById("progressPlayed");
    const progressBuffer = document.getElementById("progressBuffer");
    const progressTooltip = document.getElementById("progressTooltip");
    const currentTimeEl = document.getElementById("currentTimeEl");
    const durationTimeEl = document.getElementById("durationTimeEl");
    const muteBtn = document.getElementById("muteBtn");
    const volumeSlider = document.getElementById("volumeSlider");
    const speedBtn = document.getElementById("speedBtn");
    const theaterBtn = document.getElementById("theaterBtn");
    const fullscreenBtn = document.getElementById("fullscreenBtn");
    const bezel = document.getElementById("playerBezel");

    function triggerBezel(isPlaying) {
      bezel.innerHTML = isPlaying
        ? `<svg viewBox="0 0 24 24" width="36" height="36" fill="#fff"><path d="M8 5v14l11-7z"/></svg>`
        : `<svg viewBox="0 0 24 24" width="36" height="36" fill="#fff"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;
      bezel.classList.remove("hidden");
      void bezel.offsetWidth;
    }

    function togglePlay() {
      if (player.paused) {
        player.play();
        triggerBezel(true);
      } else {
        player.pause();
        triggerBezel(false);
      }
    }

    playPauseBtn.addEventListener("click", togglePlay);
    player.addEventListener("click", togglePlay);

    player.addEventListener("play", () => {
      container.classList.remove("paused");
      playPauseIcon.innerHTML = `<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path>`;
    });

    player.addEventListener("pause", () => {
      container.classList.add("paused");
      playPauseIcon.innerHTML = `<path d="M8 5v14l11-7z"></path>`;
    });

    player.addEventListener("timeupdate", () => {
      const pct = player.duration ? (player.currentTime / player.duration) * 100 : 0;
      progressPlayed.style.width = `${pct}%`;
      currentTimeEl.textContent = formatTime(player.currentTime);
      durationTimeEl.textContent = formatTime(player.duration);
    });

    player.addEventListener("progress", () => {
      if (player.duration && player.buffered.length > 0) {
        const end = player.buffered.end(player.buffered.length - 1);
        progressBuffer.style.width = `${(end / player.duration) * 100}%`;
      }
    });

    progressBar.addEventListener("mousemove", (e) => {
      const rect = progressBar.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      progressTooltip.style.left = `${ratio * 100}%`;
      progressTooltip.textContent = formatTime(ratio * (player.duration || 0));
      progressTooltip.classList.remove("hidden");
    });

    progressBar.addEventListener("mouseleave", () => {
      progressTooltip.classList.add("hidden");
    });

    progressBar.addEventListener("click", (e) => {
      const rect = progressBar.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      if (player.duration) {
        player.currentTime = ratio * player.duration;
      }
    });

    document.getElementById("nextVideoBtn").addEventListener("click", () => {
      const idx = VIDEOS.findIndex((v) => v.id === currentVideoId);
      const next = VIDEOS[(idx + 1) % VIDEOS.length];
      openVideoWatch(next.id);
    });

    muteBtn.addEventListener("click", () => {
      player.muted = !player.muted;
      volumeSlider.value = player.muted ? 0 : player.volume;
    });

    volumeSlider.addEventListener("input", (e) => {
      player.volume = Number(e.target.value);
      player.muted = player.volume === 0;
    });

    const speeds = [1, 1.25, 1.5, 2, 0.5];
    let speedIdx = 0;
    speedBtn.addEventListener("click", () => {
      speedIdx = (speedIdx + 1) % speeds.length;
      player.playbackRate = speeds[speedIdx];
      speedBtn.textContent = `${speeds[speedIdx]}x`;
    });

    theaterBtn.addEventListener("click", () => {
      document.getElementById("watchLayout").classList.toggle("theater");
    });

    fullscreenBtn.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        container.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });
  }

  // ------------------------------------------------------------------------
  // 8. YOUTUBE SHORTS (20 РОЛИКОВ, ПЕРЕКЛЮЧЕНИЕ, ЛАЙКИ, КОММЕНТАРИИ)
  // ------------------------------------------------------------------------
  function loadShortAt(index, autoplay = true) {
    const total = SHORTS_DATA.length;
    currentShortIndex = ((index % total) + total) % total;
    const item = SHORTS_DATA[currentShortIndex];
    const channel = CHANNELS[item.channelId];

    const videoEl = document.getElementById("shortVideoEl");
    videoEl.src = item.videoUrl;
    videoEl.poster = item.thumb;

    if (autoplay) {
      videoEl.play().catch(() => {});
    }

    document.getElementById("shortAuthorAvatar").src = channel.avatar;
    document.getElementById("shortAuthorHandle").textContent = channel.handle;
    document.getElementById("shortCaption").textContent = item.title;
    document.getElementById("shortAudioName").textContent = `Оригинальный звук — ${channel.name}`;
    document.getElementById("shortIndexIndicator").textContent = `${currentShortIndex + 1} / ${total}`;

    updateShortActionsUI();
    renderShortComments();
  }

  function updateShortActionsUI() {
    const item = SHORTS_DATA[currentShortIndex];
    const isSub = appState.subscriptions.includes(item.channelId);
    const subBtn = document.getElementById("shortSubBtn");
    subBtn.textContent = isSub ? "Вы подписаны" : "Подписаться";
    subBtn.classList.toggle("subscribed", isSub);

    const isLiked = appState.likedShorts.includes(item.id);
    const isDisliked = appState.dislikedShorts.includes(item.id);

    document.getElementById("shortLikeBtn").classList.toggle("active", isLiked);
    document.getElementById("shortDislikeBtn").classList.toggle("active", isDisliked);
    document.getElementById("shortLikeCount").textContent = formatCompactNumber(
      item.likesCount + (isLiked ? 1 : 0)
    );

    const comments = appState.shortComments[item.id] || [
      { author: "viewer_2026", date: "1 ч. назад", text: "Топовый момент! Пересмотрел 5 раз 🔥" },
      { author: "alex_pro", date: "3 ч. назад", text: "FASSKAT Shorts работает супер плавно!" }
    ];
    document.getElementById("shortCommentCount").textContent = String(comments.length);
    document.getElementById("shortDrawerCount").textContent = String(comments.length);
  }

  function renderShortComments() {
    const item = SHORTS_DATA[currentShortIndex];
    const comments = appState.shortComments[item.id] || [
      { author: "viewer_2026", date: "1 ч. назад", text: "Топовый момент! Пересмотрел 5 раз 🔥" },
      { author: "alex_pro", date: "3 ч. назад", text: "FASSKAT Shorts работает супер плавно!" }
    ];
    const list = document.getElementById("shortCommentsList");
    list.innerHTML = comments
      .map(
        (c) => `
        <div class="comment-item">
          <div class="comment-avatar" style="width:32px;height:32px;font-size:13px;">${c.author[0].toUpperCase()}</div>
          <div class="comment-body">
            <div class="comment-author-line">
              <span class="comment-author">@${c.author}</span>
              <span class="comment-date">${c.date}</span>
            </div>
            <div class="comment-text" style="font-size:13px;">${escapeHtml(c.text)}</div>
          </div>
        </div>
      `
      )
      .join("");
  }

  function initShortsInteractions() {
    const videoEl = document.getElementById("shortVideoEl");
    const playIcon = document.getElementById("shortPlayIcon");
    const muteIcon = document.getElementById("shortMuteIcon");
    const progressFill = document.getElementById("shortProgressFill");

    function toggleShortPlay() {
      if (videoEl.paused) {
        videoEl.play();
      } else {
        videoEl.pause();
      }
    }

    videoEl.addEventListener("click", toggleShortPlay);
    document.getElementById("shortPlayBtn").addEventListener("click", toggleShortPlay);

    videoEl.addEventListener("play", () => {
      playIcon.innerHTML = `<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path>`;
    });

    videoEl.addEventListener("pause", () => {
      playIcon.innerHTML = `<path d="M8 5v14l11-7z"></path>`;
    });

    videoEl.addEventListener("timeupdate", () => {
      const pct = videoEl.duration ? (videoEl.currentTime / videoEl.duration) * 100 : 0;
      progressFill.style.width = `${pct}%`;
    });

    document.getElementById("shortMuteBtn").addEventListener("click", () => {
      videoEl.muted = !videoEl.muted;
      muteIcon.innerHTML = videoEl.muted
        ? `<path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"></path>`
        : `<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"></path>`;
    });

    document.getElementById("prevShortBtn").addEventListener("click", () => loadShortAt(currentShortIndex - 1));
    document.getElementById("nextShortBtn").addEventListener("click", () => loadShortAt(currentShortIndex + 1));

    // Переключение колёсиком мыши с защитой от дребезга
    let wheelLock = false;
    document.getElementById("shortsViewport").addEventListener("wheel", (e) => {
      if (e.target.closest(".short-comments-drawer")) return;
      if (wheelLock) return;
      if (Math.abs(e.deltaY) > 25) {
        wheelLock = true;
        if (e.deltaY > 0) loadShortAt(currentShortIndex + 1);
        else loadShortAt(currentShortIndex - 1);
        setTimeout(() => {
          wheelLock = false;
        }, 420);
      }
    });

    // Подписка в Shorts
    document.getElementById("shortSubBtn").addEventListener("click", () => {
      const chId = SHORTS_DATA[currentShortIndex].channelId;
      toggleSubscription(chId);
      updateShortActionsUI();
    });

    // Лайк и Дизлайк в Shorts
    document.getElementById("shortLikeBtn").addEventListener("click", () => {
      const id = SHORTS_DATA[currentShortIndex].id;
      appState.dislikedShorts = appState.dislikedShorts.filter((x) => x !== id);
      if (appState.likedShorts.includes(id)) {
        appState.likedShorts = appState.likedShorts.filter((x) => x !== id);
      } else {
        appState.likedShorts.push(id);
        showToast("Добавлено в понравившиеся Shorts");
      }
      saveState();
      updateShortActionsUI();
    });

    document.getElementById("shortDislikeBtn").addEventListener("click", () => {
      const id = SHORTS_DATA[currentShortIndex].id;
      appState.likedShorts = appState.likedShorts.filter((x) => x !== id);
      if (appState.dislikedShorts.includes(id)) {
        appState.dislikedShorts = appState.dislikedShorts.filter((x) => x !== id);
      } else {
        appState.dislikedShorts.push(id);
      }
      saveState();
      updateShortActionsUI();
    });

    // Комментарии Shorts
    const drawer = document.getElementById("shortCommentsDrawer");
    document.getElementById("shortCommentBtn").addEventListener("click", () => {
      drawer.classList.toggle("hidden");
    });
    document.getElementById("closeShortDrawerBtn").addEventListener("click", () => {
      drawer.classList.add("hidden");
    });

    document.getElementById("shortCommentForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("shortCommentInput");
      const text = input.value.trim();
      if (!text) return;
      const id = SHORTS_DATA[currentShortIndex].id;
      const base = appState.shortComments[id] || [
        { author: "viewer_2026", date: "1 ч. назад", text: "Топовый момент! Пересмотрел 5 раз 🔥" },
        { author: "alex_pro", date: "3 ч. назад", text: "FASSKAT Shorts работает супер плавно!" }
      ];
      appState.shortComments[id] = [{ author: "fasskat_creator", date: "Только что", text }, ...base];
      saveState();
      input.value = "";
      updateShortActionsUI();
      renderShortComments();
    });

    document.getElementById("shortShareBtn").addEventListener("click", () => {
      openShareModal(`https://fasskat.tv/shorts/${SHORTS_DATA[currentShortIndex].id}`);
    });
  }

  // ------------------------------------------------------------------------
  // 9. ПОДПИСКИ, УВЕДОМЛЕНИЯ, ПОИСК И МОДАЛЬНЫЕ ОКНА
  // ------------------------------------------------------------------------
  function toggleSubscription(channelId) {
    const ch = CHANNELS[channelId];
    if (appState.subscriptions.includes(channelId)) {
      appState.subscriptions = appState.subscriptions.filter((id) => id !== channelId);
      showToast(`Вы отписались от канала «${ch.name}»`);
    } else {
      appState.subscriptions.push(channelId);
      showToast(`Подписка оформлена: ${ch.name}`);
    }
    saveState();
    renderSidebarSubscriptions();
  }

  function renderNotifications() {
    const list = document.getElementById("notifList");
    const badge = document.getElementById("notifBadge");
    badge.classList.toggle("hidden", appState.notificationsRead);

    const items = VIDEOS.slice(0, 4);
    list.innerHTML = items
      .map((v) => {
        const ch = CHANNELS[v.channelId];
        return `
          <div class="notif-item" data-notif-video="${v.id}">
            <img src="${ch.avatar}" alt="" class="notif-avatar" />
            <div class="notif-text">
              <div><strong>${ch.name}</strong>: Новое видео «${v.title}»</div>
              <div class="notif-time">${v.publishedAt}</div>
            </div>
            <img src="${v.thumbnail}" alt="" class="notif-thumb" />
          </div>
        `;
      })
      .join("");

    list.querySelectorAll(".notif-item").forEach((el) => {
      el.addEventListener("click", () => {
        document.getElementById("notifMenu").classList.add("hidden");
        switchView("watch", { videoId: el.dataset.notifVideo });
      });
    });
  }

  function openCardContextMenu(anchorBtn, videoId) {
    contextTargetVideoId = videoId;
    const menu = document.getElementById("cardContextMenu");
    const rect = anchorBtn.getBoundingClientRect();
    menu.classList.remove("hidden");

    const top = Math.min(window.innerHeight - 160, rect.bottom + 4);
    const left = Math.max(12, Math.min(window.innerWidth - 272, rect.right - 260));
    menu.style.top = `${top}px`;
    menu.style.left = `${left}px`;
  }

  function openShareModal(url) {
    document.getElementById("shareUrlInput").value = url;
    document.getElementById("shareModal").classList.remove("hidden");
  }

  // ------------------------------------------------------------------------
  // 10. ИНИЦИАЛИЗАЦИЯ ВСЕХ ОБРАБОТЧИКОВ СОБЫТИЙ
  // ------------------------------------------------------------------------
  function initEventListeners() {
    // Кнопка гамбургер-меню
    document.getElementById("guideBtn").addEventListener("click", () => {
      if (currentView === "watch") {
        const isOpen = document.body.classList.toggle("drawer-open");
        document.getElementById("sidebarBackdrop").classList.toggle("hidden", !isOpen);
      } else {
        document.body.classList.toggle("sidebar-collapsed");
      }
    });

    document.getElementById("sidebarBackdrop").addEventListener("click", closeWatchDrawer);

    // Логотип FASSKAT -> Главная
    document.getElementById("logoBtn").addEventListener("click", (e) => {
      e.preventDefault();
      searchQuery = "";
      activeCategory = "Все";
      currentNavTab = "home";
      document.getElementById("searchInput").value = "";
      document.getElementById("searchClearBtn").classList.add("hidden");
      renderCategoryChips();
      switchView("home");
    });

    // Навигация из левого меню и меню пользователя
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nav = btn.dataset.nav;
        document.getElementById("userMenu").classList.add("hidden");
        if (nav === "shorts") {
          switchView("shorts");
        } else {
          currentNavTab = nav;
          activeCategory = "Все";
          renderCategoryChips();
          switchView("home");
        }
      });
    });

    // Категории из блока «Навигатор» в сайдбаре
    document.querySelectorAll("[data-category]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        currentNavTab = "home";
        renderCategoryChips();
        switchView("home");
      });
    });

    // Поисковая строка + живые подсказки
    const searchInput = document.getElementById("searchInput");
    const searchClearBtn = document.getElementById("searchClearBtn");
    const suggestionsBox = document.getElementById("searchSuggestions");

    searchInput.addEventListener("input", () => {
      const val = searchInput.value;
      searchClearBtn.classList.toggle("hidden", val.length === 0);

      if (val.trim().length > 0) {
        const matches = VIDEOS.filter((v) =>
          v.title.toLowerCase().includes(val.trim().toLowerCase())
        ).slice(0, 5);

        if (matches.length > 0) {
          suggestionsBox.innerHTML = matches
            .map(
              (m) => `
              <div class="suggestion-item" data-sug="${escapeHtml(m.title)}">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20.87 20.17l-5.59-5.59C16.35 13.35 17 11.75 17 10c0-3.87-3.13-7-7-7s-7 3.13-7 7 3.13 7 7 7c1.75 0 3.35-.65 4.58-1.71l5.59 5.59.7-.71zM10 16c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/></svg>
                <span>${m.title}</span>
              </div>
            `
            )
            .join("");
          suggestionsBox.classList.remove("hidden");

          suggestionsBox.querySelectorAll(".suggestion-item").forEach((item) => {
            item.addEventListener("click", () => {
              searchInput.value = item.dataset.sug;
              searchQuery = item.dataset.sug;
              suggestionsBox.classList.add("hidden");
              switchView("home");
            });
          });
        } else {
          suggestionsBox.classList.add("hidden");
        }
      } else {
        suggestionsBox.classList.add("hidden");
      }
    });

    searchClearBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchQuery = "";
      searchClearBtn.classList.add("hidden");
      suggestionsBox.classList.add("hidden");
      if (currentView === "home") renderHomeFeed();
    });

    document.getElementById("searchForm").addEventListener("submit", (e) => {
      e.preventDefault();
      searchQuery = searchInput.value;
      suggestionsBox.classList.add("hidden");
      switchView("home");
    });

    document.getElementById("clearFilterBtn").addEventListener("click", () => {
      searchQuery = "";
      activeCategory = "Все";
      currentNavTab = "home";
      searchInput.value = "";
      searchClearBtn.classList.add("hidden");
      renderCategoryChips();
      renderHomeFeed();
      updateNavHighlight();
    });

    // Голосовой поиск
    document.getElementById("voiceSearchBtn").addEventListener("click", () => {
      document.getElementById("voiceModal").classList.remove("hidden");
    });
    document.getElementById("closeVoiceModalBtn").addEventListener("click", () => {
      document.getElementById("voiceModal").classList.add("hidden");
    });
    document.querySelectorAll(".voice-sample-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const q = btn.dataset.query;
        searchInput.value = q;
        searchQuery = q;
        searchClearBtn.classList.remove("hidden");
        document.getElementById("voiceModal").classList.add("hidden");
        switchView("home");
      });
    });

    // Выпадающие меню в шапке (Создать, Уведомления, Профиль)
    const dropdownPairs = [
      ["createBtn", "createMenu"],
      ["notifBtn", "notifMenu"],
      ["userMenuBtn", "userMenu"]
    ];

    dropdownPairs.forEach(([btnId, menuId]) => {
      document.getElementById(btnId).addEventListener("click", (e) => {
        e.stopPropagation();
        const targetMenu = document.getElementById(menuId);
        const wasHidden = targetMenu.classList.contains("hidden");
        document.querySelectorAll(".yt-dropdown").forEach((d) => d.classList.add("hidden"));
        if (wasHidden) targetMenu.classList.remove("hidden");
      });
    });

    document.getElementById("clearNotifBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      appState.notificationsRead = true;
      saveState();
      renderNotifications();
      showToast("Все уведомления отмечены как прочитанные");
    });

    // Переключение светлой/тёмной темы
    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      const nextTheme = appState.theme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      showToast(nextTheme === "dark" ? "Включена тёмная тема" : "Включена светлая тема");
    });

    // Сброс LocalStorage
    document.getElementById("resetStorageBtn").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      appState = { ...defaultState };
      applyTheme("dark");
      renderSidebarSubscriptions();
      renderNotifications();
      switchView("home");
      showToast("Настройки FASSKAT сброшены");
    });

    // Действия на странице просмотра (Watch)
    document.getElementById("watchSubscribeBtn").addEventListener("click", () => {
      const video = VIDEOS.find((v) => v.id === currentVideoId);
      if (video) {
        toggleSubscription(video.channelId);
        updateWatchButtonsState();
      }
    });

    document.getElementById("watchLikeBtn").addEventListener("click", () => {
      const id = currentVideoId;
      appState.dislikedVideos = appState.dislikedVideos.filter((x) => x !== id);
      if (appState.likedVideos.includes(id)) {
        appState.likedVideos = appState.likedVideos.filter((x) => x !== id);
      } else {
        appState.likedVideos.push(id);
        showToast("Добавлено в «Понравившиеся»");
      }
      saveState();
      updateWatchButtonsState();
    });

    document.getElementById("watchDislikeBtn").addEventListener("click", () => {
      const id = currentVideoId;
      appState.likedVideos = appState.likedVideos.filter((x) => x !== id);
      if (appState.dislikedVideos.includes(id)) {
        appState.dislikedVideos = appState.dislikedVideos.filter((x) => x !== id);
      } else {
        appState.dislikedVideos.push(id);
        showToast("Отметка «Не нравится» учтена");
      }
      saveState();
      updateWatchButtonsState();
    });

    document.getElementById("watchSaveBtn").addEventListener("click", () => {
      const id = currentVideoId;
      if (appState.savedVideos.includes(id)) {
        appState.savedVideos = appState.savedVideos.filter((x) => x !== id);
        showToast("Удалено из «Смотреть позже»");
      } else {
        appState.savedVideos.push(id);
        showToast("Сохранено в «Смотреть позже»");
      }
      saveState();
      updateWatchButtonsState();
    });

    document.getElementById("watchShareBtn").addEventListener("click", () => {
      openShareModal(`https://fasskat.tv/watch?v=${currentVideoId}`);
    });

    // Разворачивание описания
    document.getElementById("watchDescriptionBox").addEventListener("click", () => {
      const text = document.getElementById("watchDescriptionText");
      const btn = document.getElementById("descToggleBtn");
      const isCollapsed = text.classList.toggle("collapsed");
      btn.textContent = isCollapsed ? "Ещё" : "Свернуть";
    });

    // Добавление комментария на странице Watch
    const commentInput = document.getElementById("newCommentInput");
    const commentActions = document.getElementById("commentFormActions");
    const submitCommentBtn = document.getElementById("submitCommentBtn");

    commentInput.addEventListener("focus", () => {
      commentActions.classList.remove("hidden");
    });

    commentInput.addEventListener("input", () => {
      submitCommentBtn.disabled = commentInput.value.trim().length === 0;
    });

    document.getElementById("cancelCommentBtn").addEventListener("click", () => {
      commentInput.value = "";
      submitCommentBtn.disabled = true;
      commentActions.classList.add("hidden");
    });

    submitCommentBtn.addEventListener("click", () => {
      const text = commentInput.value.trim();
      if (!text) return;
      if (!appState.userComments[currentVideoId]) {
        appState.userComments[currentVideoId] = [];
      }
      appState.userComments[currentVideoId].unshift({
        author: "Алексей Громов",
        date: "Только что",
        text,
        likes: 1
      });
      saveState();
      commentInput.value = "";
      submitCommentBtn.disabled = true;
      commentActions.classList.add("hidden");
      const video = VIDEOS.find((v) => v.id === currentVideoId);
      renderComments(video);
      showToast("Комментарий добавлен");
    });

    // Модальное окно «Поделиться»
    document.getElementById("closeShareModalBtn").addEventListener("click", () => {
      document.getElementById("shareModal").classList.add("hidden");
    });

    document.getElementById("copyShareUrlBtn").addEventListener("click", () => {
      const input = document.getElementById("shareUrlInput");
      input.select();
      navigator.clipboard?.writeText(input.value).catch(() => {});
      showToast("Ссылка скопирована в буфер обмена");
      document.getElementById("shareModal").classList.add("hidden");
    });

    // Контекстное меню карточки видео
    document.getElementById("cardContextMenu").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn || !contextTargetVideoId) return;
      const action = btn.dataset.action;

      if (action === "save") {
        if (!appState.savedVideos.includes(contextTargetVideoId)) {
          appState.savedVideos.push(contextTargetVideoId);
          saveState();
        }
        showToast("Добавлено в «Смотреть позже»");
      } else if (action === "share") {
        openShareModal(`https://fasskat.tv/watch?v=${contextTargetVideoId}`);
      } else if (action === "hide") {
        appState.hiddenVideos.push(contextTargetVideoId);
        saveState();
        renderHomeFeed();
        showToast("Видео скрыто из ленты рекомендаций");
      }
      document.getElementById("cardContextMenu").classList.add("hidden");
    });

    // Универсальные кнопки с data-toast
    document.querySelectorAll("[data-toast]").forEach((el) => {
      el.addEventListener("click", () => {
        showToast(el.dataset.toast);
      });
    });

    // Закрытие выпадающих меню при клике вне них
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".dropdown-wrapper") && !e.target.closest(".card-context-menu")) {
        document.querySelectorAll(".yt-dropdown").forEach((d) => d.classList.add("hidden"));
      }
      if (!e.target.closest(".search-box")) {
        suggestionsBox.classList.add("hidden");
      }
    });

    // Горячие клавиши YouTube (K/Space, M, F, T, стрелки в Shorts)
    document.addEventListener("keydown", (e) => {
      if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;

      if (currentView === "watch") {
        const player = document.getElementById("mainVideoPlayer");
        if (e.code === "Space" || e.key.toLowerCase() === "k") {
          e.preventDefault();
          player.paused ? player.play() : player.pause();
        } else if (e.key.toLowerCase() === "m") {
          player.muted = !player.muted;
        } else if (e.key.toLowerCase() === "t") {
          document.getElementById("watchLayout").classList.toggle("theater");
        } else if (e.key.toLowerCase() === "f") {
          document.getElementById("fullscreenBtn").click();
        } else if (e.code === "ArrowRight") {
          player.currentTime += 5;
        } else if (e.code === "ArrowLeft") {
          player.currentTime -= 5;
        }
      } else if (currentView === "shorts") {
        if (e.code === "ArrowDown") {
          e.preventDefault();
          loadShortAt(currentShortIndex + 1);
        } else if (e.code === "ArrowUp") {
          e.preventDefault();
          loadShortAt(currentShortIndex - 1);
        }
      }
    });
  }

  // ------------------------------------------------------------------------
  // 11. ЗАПУСК ПРИЛОЖЕНИЯ
  // ------------------------------------------------------------------------
  function bootstrap() {
    applyTheme(appState.theme);
    renderCategoryChips();
    renderSidebarSubscriptions();
    renderNotifications();
    renderHomeFeed();
    renderHomeShortsShelf();
    initCustomPlayerControls();
    initShortsInteractions();
    initEventListeners();
  }

  document.addEventListener("DOMContentLoaded", bootstrap);
})();