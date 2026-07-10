export type OfferCategory = {
  slug: string;
  name: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroDescription: string;
};

export type PartnerProgram = {
  slug: string;
  name: string;
  category: string;
  network: string;
  tagline: string;
  excerpt: string;
  commission: string;
  geos: string[];
  trafficSources: string[];
  paymentModels: string[];
  payoutFrequency: string;
  minimumPayout: string;
  advantages: string[];
  suitableFor: string[];
  limitations: string[];
  trustScore: number;
};

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  profit: string;
  vertical: string;
  trafficSource: string;
  timeline: string;
  lessons: string[];
};

export type LearningGuide = {
  slug: string;
  title: string;
  summary: string;
  level: "Новичок" | "Middle" | "Pro";
  readTime: string;
  bullets: string[];
};

export type SeoCluster = {
  cluster: string;
  intent: string;
  keywords: string[];
};

export type ContentPlanItem = {
  day: string;
  title: string;
  targetQuery: string;
  searchIntent: string;
  cta: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const siteName = "PartnerHub";
export const siteUrl = "https://partnerhub.local";

export const offerCategories: OfferCategory[] = [
  {
    slug: "gambling",
    name: "Гемблинг",
    shortDescription: "Казино, слоты, live casino и hybrid iGaming офферы.",
    seoTitle: "Гемблинг партнёрки: лучшие casino affiliate programs",
    seoDescription:
      "Рейтинг гемблинг партнёрок с ревшарой, CPA, hybrid-моделями, гео, отзывами и условиями для арбитража.",
    heroTitle: "Гемблинг партнёрки для premium-трафика",
    heroDescription:
      "Собрали casino affiliate programs с прозрачными условиями, понятной аналитикой и офферами под SEO, PPC, ASO, Telegram и influence.",
  },
  {
    slug: "betting",
    name: "Беттинг",
    shortDescription: "Букмекерские офферы, прематч, live и fantasy products.",
    seoTitle: "Беттинг партнёрки: sportsbook affiliate programs",
    seoDescription:
      "Сравнение betting affiliate programs по ставкам, гео, CPA, revshare и требованиям к источникам трафика.",
    heroTitle: "Беттинг партнёрки для спортивного трафика",
    heroDescription:
      "Список sportsbook affiliate programs с условиями под football, esports, live betting и mixed traffic funnels.",
  },
  {
    slug: "binary-options",
    name: "Бинарные опционы",
    shortDescription: "Партнёрки под трейдинг-лендинги и education funnels.",
    seoTitle: "Партнёрки бинарных опционов: рейтинг и отзывы",
    seoDescription:
      "Каталог партнёрок бинарных опционов с описанием payout-моделей, гео и особенностей воронки.",
    heroTitle: "Партнёрки бинарных опционов",
    heroDescription:
      "Подборка офферов для команд, которые работают с лидогенерацией в трейдинг-нише и education funnels.",
  },
  {
    slug: "forex",
    name: "Форекс",
    shortDescription: "IB, CPA и revenue share модели для forex-брокеров.",
    seoTitle: "Форекс партнёрки: лучшие forex affiliate programs",
    seoDescription:
      "Список forex affiliate programs с ревшарой, CPL, CPA, гео и форматами монетизации трафика.",
    heroTitle: "Форекс партнёрки для финансового трафика",
    heroDescription:
      "Выбирайте forex affiliate programs по типу монетизации, качеству кабинета и требованиям к KYC.",
  },
  {
    slug: "dating",
    name: "Дейтинг",
    shortDescription: "Smartlink, SOI/DOI и premium dating offers.",
    seoTitle: "Дейтинг партнёрки: dating affiliate programs",
    seoDescription:
      "Рейтинг dating affiliate programs с гео, payout-моделями и рекомендациями по монетизации adult и mainstream трафика.",
    heroTitle: "Дейтинг партнёрки",
    heroDescription:
      "Каталог dating offers для команд, которые хотят монетизировать social, SEO, native и adult traffic.",
  },
  {
    slug: "finance",
    name: "Финансовые",
    shortDescription: "Финтех, loan, card issuing и personal finance офферы.",
    seoTitle: "Финансовые партнёрки: кредитные и финтех офферы",
    seoDescription:
      "Обзор финансовых партнёрок по CPL, CPA, approve rate, гео и регуляторным ограничениям.",
    heroTitle: "Финансовые партнёрки",
    heroDescription:
      "Собрали офферы под personal finance, leadgen, comparison-площадки и экспертный контент.",
  },
  {
    slug: "sweepstakes",
    name: "Свипстейки",
    shortDescription: "Email submit и pin-submit offers для массового трафика.",
    seoTitle: "Свипстейки партнёрки: sweepstakes offers и сети",
    seoDescription:
      "Список sweepstakes offers и партнёрок по гео, payout, whitelist-источникам и anti-fraud требованиям.",
    heroTitle: "Свипстейки офферы",
    heroDescription:
      "Подборка email submit и mobile submit офферов для медиабаинга, push, native и social.",
  },
  {
    slug: "crypto",
    name: "Криптовалютные",
    shortDescription: "Биржи, wallets, on-ramp, education и copy trading offers.",
    seoTitle: "Крипто партнёрки: crypto affiliate programs",
    seoDescription:
      "Каталог crypto affiliate programs по revshare, CPA, гео, продукту и степени доверия бренду.",
    heroTitle: "Крипто партнёрки",
    heroDescription:
      "Рейтинг crypto offers для трафика на биржи, кошельки, copy-trading, launchpads и обучение.",
  },
  {
    slug: "file-hosting",
    name: "Файловые",
    shortDescription: "File sharing, download, utility и monetization networks.",
    seoTitle: "Файловые партнёрки: file hosting affiliate programs",
    seoDescription:
      "Обзор file hosting affiliate programs и download-офферов по payout, GEO и форматам монетизации.",
    heroTitle: "Файловые партнёрки",
    heroDescription:
      "Нишевые сети для download-трафика, utility funnels и SEO-площадок с evergreen запросами.",
  },
  {
    slug: "nutra",
    name: "Нутра",
    shortDescription: "COD, SS, trial и whitehat нутра-офферы.",
    seoTitle: "Нутра партнёрки: nutra offers и affiliate networks",
    seoDescription:
      "Каталог нутра партнёрок с payout-моделями, call center качеством и особенностями вертикали.",
    heroTitle: "Нутра партнёрки",
    heroDescription:
      "Подборка nutra offers для арбитража с разбивкой по гео, payout-моделям и требованиям к креативам.",
  },
  {
    slug: "education",
    name: "Образовательные",
    shortDescription: "EdTech, курсы, skill-up и B2C education offers.",
    seoTitle: "Образовательные партнёрки: EdTech affiliate programs",
    seoDescription:
      "Рейтинг образовательных партнёрок по CPL, CPA, LTV и удобству для SEO и контентных проектов.",
    heroTitle: "Образовательные партнёрки",
    heroDescription:
      "Список education offers для контентных сайтов, медиа и performance-команд.",
  },
];

export const partnerPrograms: PartnerProgram[] = [
  {
    slug: "royal-ace-affiliates",
    name: "Royal Ace Affiliates",
    category: "gambling",
    network: "Independent",
    tagline: "Premium casino partner program for SEO and media buyers.",
    excerpt:
      "Подходит командам, которым важны hybrid deal, быстрые выплаты и широкая витрина casino брендов под Tier-1 и LATAM.",
    commission: "CPA до $600 / RevShare до 45% / Hybrid",
    geos: ["CA", "NZ", "DE", "BR", "CL"],
    trafficSources: ["SEO", "PPC", "Telegram", "Native", "Influence"],
    paymentModels: ["CPA", "RevShare", "Hybrid"],
    payoutFrequency: "Раз в неделю",
    minimumPayout: "$300",
    advantages: [
      "Персональные условия под объём",
      "Менеджер с быстрым SLA",
      "Отдельные бонусные страницы под SEO",
    ],
    suitableFor: ["SEO-команды", "Арбитражники", "Сайты с обзорами казино"],
    limitations: ["Нужна предварительная модерация PPC", "Строгий anti-fraud"],
    trustScore: 9.3,
  },
  {
    slug: "slot-club-partners",
    name: "Slot Club Partners",
    category: "gambling",
    network: "Aggregator",
    tagline: "Casino and live-vertical stack with strong retention metrics.",
    excerpt:
      "Сильный вариант для обзоров и SEO-страниц по слотам, live casino и branded traffic.",
    commission: "CPA до $450 / RevShare до 40%",
    geos: ["FI", "NO", "SE", "PL", "CZ"],
    trafficSources: ["SEO", "ASO", "Email", "Influence"],
    paymentModels: ["CPA", "RevShare"],
    payoutFrequency: "Два раза в месяц",
    minimumPayout: "$200",
    advantages: [
      "Высокая конверсия на скандинавском трафике",
      "Подробная статистика по воронке",
      "Есть эксклюзивы по branded queries",
    ],
    suitableFor: ["SEO-проекты", "Контентные медиа", "ASO-трафик"],
    limitations: ["Меньше гео вне Европы"],
    trustScore: 8.9,
  },
  {
    slug: "betcore-affiliates",
    name: "BetCore Affiliates",
    category: "betting",
    network: "Sportsbook",
    tagline: "Sportsbook partnership built for football, esports and live lines.",
    excerpt:
      "Партнёрка под спортивный контент, прогнозники и live-betting воронки.",
    commission: "CPA до $350 / RevShare до 35%",
    geos: ["IN", "BR", "MX", "ES", "NG"],
    trafficSources: ["SEO", "YouTube", "Telegram", "Push"],
    paymentModels: ["CPA", "RevShare", "Hybrid"],
    payoutFrequency: "Раз в неделю",
    minimumPayout: "$250",
    advantages: [
      "Отдельные промо под спортсезоны",
      "Хороший hold для mixed traffic",
      "Быстрая постбэк-настройка",
    ],
    suitableFor: ["Спортивные сайты", "Telegram-капперы", "Медиабаинг"],
    limitations: ["Нельзя мотивированный трафик"],
    trustScore: 8.8,
  },
  {
    slug: "tradeflow-options",
    name: "TradeFlow Options",
    category: "binary-options",
    network: "Finance Leadgen",
    tagline: "Binary options funnel with webinar and education prelanders.",
    excerpt:
      "Офферная связка для education preland + registration funnel в высоком чеке.",
    commission: "CPA до $800 / CPL + RevShare",
    geos: ["AE", "ZA", "IN", "MY", "VN"],
    trafficSources: ["Native", "SEO", "Email", "Push"],
    paymentModels: ["CPA", "CPL", "Hybrid"],
    payoutFrequency: "Раз в две недели",
    minimumPayout: "$500",
    advantages: [
      "Есть white-label education pages",
      "Высокий payout на quality leads",
      "Подходит под длинные воронки",
    ],
    suitableFor: ["Финансовые лидген-проекты", "Native buyers"],
    limitations: ["Жесткая проверка compliance"],
    trustScore: 8.2,
  },
  {
    slug: "primefx-partners",
    name: "PrimeFX Partners",
    category: "forex",
    network: "Broker",
    tagline: "Forex IB and CPA program with strong analytics for paid traffic.",
    excerpt:
      "Подходит для обзоров брокеров, образовательных сайтов и paid funnels под трейдинг.",
    commission: "CPA до $1200 / IB RevShare",
    geos: ["MENA", "LATAM", "APAC"],
    trafficSources: ["SEO", "Native", "Webinars", "YouTube"],
    paymentModels: ["CPA", "RevShare", "CPL"],
    payoutFrequency: "Раз в месяц",
    minimumPayout: "$500",
    advantages: [
      "Многоязычные лендинги",
      "Сильная аналитика по депозитам",
      "Поддержка контентных воронок",
    ],
    suitableFor: ["Обзоры брокеров", "YouTube-каналы", "Вебинарные воронки"],
    limitations: ["Длинный апрув лидов"],
    trustScore: 8.7,
  },
  {
    slug: "velvet-date-network",
    name: "Velvet Date Network",
    category: "dating",
    network: "Smartlink",
    tagline: "Mainstream and premium dating smartlink for mixed traffic.",
    excerpt:
      "Оптимален для social, SEO и email-баз с сегментацией по возрасту и интересам.",
    commission: "SOI / DOI / CPA до $120",
    geos: ["US", "UK", "FR", "DE", "AU"],
    trafficSources: ["SEO", "Social", "Native", "Email"],
    paymentModels: ["SOI", "DOI", "CPA"],
    payoutFrequency: "Раз в неделю",
    minimumPayout: "$100",
    advantages: [
      "Smartlink с автооптимизацией",
      "Широкий geo spread",
      "Подходит для контентных сайтов",
    ],
    suitableFor: ["SEO-медиа", "Email-паблишеры", "Social buyers"],
    limitations: ["Нужно соблюдать brand safety"],
    trustScore: 8.1,
  },
  {
    slug: "finbridge-leads",
    name: "FinBridge Leads",
    category: "finance",
    network: "Fintech",
    tagline: "Personal finance and loan funnels with strong CPL economics.",
    excerpt:
      "Хорошо работает на comparison-страницах, калькуляторах и SEO-запросах по займам.",
    commission: "CPL до $90 / CPA до $220",
    geos: ["PL", "ES", "MX", "BR", "ID"],
    trafficSources: ["SEO", "PPC", "Native", "Email"],
    paymentModels: ["CPL", "CPA"],
    payoutFrequency: "Раз в неделю",
    minimumPayout: "$150",
    advantages: [
      "Высокий approve на поисковом трафике",
      "Есть API-виджеты под витрины",
      "Понятные ограничения по compliance",
    ],
    suitableFor: ["SEO-сайты", "Сравнительные сервисы", "Контентные медиа"],
    limitations: ["Строгие правила по обещаниям в креативах"],
    trustScore: 9.1,
  },
  {
    slug: "sweep-max",
    name: "Sweep Max",
    category: "sweepstakes",
    network: "CPA network",
    tagline: "High-volume sweepstakes marketplace for push and native teams.",
    excerpt:
      "Подборка mass-market офферов с whitelisted источниками и гибким payout.",
    commission: "CPA до $45 / Email submit",
    geos: ["US", "CA", "AU", "ZA", "PH"],
    trafficSources: ["Push", "Native", "Display", "Social"],
    paymentModels: ["CPA", "Email Submit"],
    payoutFrequency: "Два раза в неделю",
    minimumPayout: "$100",
    advantages: [
      "Быстрый запуск по пуш-трафику",
      "Широкий выбор офферов",
      "Понятные cap и anti-fraud правила",
    ],
    suitableFor: ["Push buyers", "Native buyers"],
    limitations: ["Короткий life cycle офферов"],
    trustScore: 7.9,
  },
  {
    slug: "blockyield-affiliates",
    name: "BlockYield Affiliates",
    category: "crypto",
    network: "Exchange",
    tagline: "Crypto exchange partner program with hybrid monetization.",
    excerpt:
      "Подходит для крипто-медиа, YouTube-обзоров, SEO и образовательных воронок.",
    commission: "RevShare до 50% / CPA до $900",
    geos: ["EU", "LATAM", "SEA", "CIS"],
    trafficSources: ["SEO", "YouTube", "Telegram", "Influence"],
    paymentModels: ["CPA", "RevShare", "Hybrid"],
    payoutFrequency: "Раз в месяц",
    minimumPayout: "$250",
    advantages: [
      "Высокий LTV трейдеров",
      "Поддержка sub-affiliate",
      "Подходит под экспертные статьи",
    ],
    suitableFor: ["Крипто-медиа", "Телеграм-каналы", "YouTube"],
    limitations: ["Регуляторные ограничения по гео"],
    trustScore: 9.0,
  },
  {
    slug: "downloadvault",
    name: "DownloadVault",
    category: "file-hosting",
    network: "File monetization",
    tagline: "Download monetization partner program for evergreen SEO traffic.",
    excerpt:
      "Нишевая партнёрка для сайтов с download intent и how-to контентом.",
    commission: "PPS / PPD / CPA",
    geos: ["US", "DE", "FR", "IT", "BR"],
    trafficSources: ["SEO", "Direct", "Communities"],
    paymentModels: ["PPS", "PPD", "CPA"],
    payoutFrequency: "Раз в неделю",
    minimumPayout: "$50",
    advantages: [
      "Подходит под long-tail SEO",
      "Прозрачная статистика по загрузкам",
      "Высокий retention returning users",
    ],
    suitableFor: ["SEO-сайты", "Файловые проекты"],
    limitations: ["Узкая вертикаль"],
    trustScore: 7.8,
  },
  {
    slug: "nutra-peak",
    name: "Nutra Peak",
    category: "nutra",
    network: "Direct advertiser",
    tagline: "COD and SS nutra offers with strong call center support.",
    excerpt:
      "Для команд, которым нужен контролируемый аппрув, call center и whitehat-позиционирование.",
    commission: "CPA до $55 / COD / SS",
    geos: ["IT", "ES", "RO", "BG", "KSA"],
    trafficSources: ["Native", "Facebook", "TikTok", "SEO"],
    paymentModels: ["CPA", "COD", "Straight Sale"],
    payoutFrequency: "Раз в неделю",
    minimumPayout: "$200",
    advantages: [
      "Сильный call center",
      "Быстрые проверки связок",
      "Много адаптированных лендингов",
    ],
    suitableFor: ["Медиабаинг", "SEO-витрины", "Контент под health queries"],
    limitations: ["Требуется аккуратный compliance"],
    trustScore: 8.6,
  },
  {
    slug: "academy-flow",
    name: "Academy Flow",
    category: "education",
    network: "EdTech",
    tagline: "Education affiliate program for skill-up and career-switch funnels.",
    excerpt:
      "Монетизация информационного трафика по digital skills, analytics и product education.",
    commission: "CPA до $180 / RevShare 20%",
    geos: ["US", "UK", "EU", "MENA"],
    trafficSources: ["SEO", "Email", "YouTube", "Communities"],
    paymentModels: ["CPA", "RevShare"],
    payoutFrequency: "Раз в месяц",
    minimumPayout: "$100",
    advantages: [
      "Подходит для медиа и блогов",
      "Сильные evergreen-запросы",
      "Высокий trust у аудитории",
    ],
    suitableFor: ["Контентные проекты", "YouTube", "Email-медиа"],
    limitations: ["Меньше чек, чем в finance/gambling"],
    trustScore: 8.5,
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "seo-casino-comparison-latam",
    title: "Кейс: SEO-витрина казино под LATAM с доходом $18 400 за 4 месяца",
    summary:
      "Контентная стратегия на branded + intent-driven запросах, витрина обзоров и deep pages под платежные методы.",
    profit: "$18 400",
    vertical: "Гемблинг",
    trafficSource: "SEO",
    timeline: "4 месяца",
    lessons: [
      "Сильнее всего отработали страницы под brand + bonus intent",
      "Сравнение бонусов и скоростей выплат увеличило глубину просмотра",
      "Нужны отдельные кластеры под платежные методы и mobile experience",
    ],
  },
  {
    slug: "telegram-betting-funnel",
    title: "Кейс: betting funnel через Telegram и short-form контент на $9 700",
    summary:
      "Связка из спортивного контента, предматчевых сигналов и page cluster под сезонный спрос.",
    profit: "$9 700",
    vertical: "Беттинг",
    trafficSource: "Telegram + SEO",
    timeline: "6 недель",
    lessons: [
      "Лучше работали страницы под матчи и турниры",
      "Telegram усилил повторные визиты и retention",
      "FAQ-блоки подняли CTR из поиска по long-tail запросам",
    ],
  },
  {
    slug: "crypto-education-content",
    title: "Кейс: crypto-education hub с доходом $12 200 на обучающем трафике",
    summary:
      "Контентный хаб для новичков с биржевыми обзорами, гайдами по безопасности и comparison pages.",
    profit: "$12 200",
    vertical: "Крипто",
    trafficSource: "SEO + Email",
    timeline: "3 месяца",
    lessons: [
      "Сработали гайды со сравнением комиссий и onboarding",
      "Письма с digest возвращали аудиторию на обзоры бирж",
      "Лучшие конверсии дали страницы под brand + review queries",
    ],
  },
];

export const learningGuides: LearningGuide[] = [
  {
    slug: "how-to-start-gambling-affiliate-site",
    title: "Как запустить гемблинг affiliate-сайт с нуля",
    summary:
      "Пошаговый маршрут от ниши и семантики до витрины партнёрок, внутренних ссылок и монетизации.",
    level: "Новичок",
    readTime: "12 минут",
    bullets: [
      "Как выбрать гео и тип трафика",
      "Какие страницы нужны на старте",
      "Как собрать кластеры под коммерческий и информационный интент",
    ],
  },
  {
    slug: "seo-architecture-for-affiliate-review-sites",
    title: "SEO-архитектура review-сайта под affiliate traffic",
    summary:
      "Разбираем структуру разделов, перелинковку, money pages и content hubs без каннибализации запросов.",
    level: "Middle",
    readTime: "14 минут",
    bullets: [
      "Как строить кластеры под категории и бренды",
      "Какие фильтры и блоки усиливают индексацию",
      "Как проектировать commercial + editorial pages",
    ],
  },
  {
    slug: "how-to-vet-affiliate-programs",
    title: "Как проверять партнёрки перед запуском трафика",
    summary:
      "Список критериев: payout, hold, anti-fraud, support, tracking, subid, API и реальный LTV.",
    level: "Pro",
    readTime: "10 минут",
    bullets: [
      "Чеклист due diligence для affiliate manager call",
      "Какие red flags встречаются чаще всего",
      "Какие вопросы задавать до первого залива",
    ],
  },
];

export const semanticCore: SeoCluster[] = [
  {
    cluster: "Коммерческие запросы по партнёркам казино",
    intent: "Выбор программы и сравнение условий",
    keywords: [
      "гемблинг партнерки",
      "казино партнерки",
      "casino affiliate programs",
      "лучшие партнерки казино",
      "casino affiliate network",
      "партнерская программа казино revshare",
      "casino cpa offers",
      "hybrid casino affiliate",
    ],
  },
  {
    cluster: "Брендовые запросы",
    intent: "Найти обзор конкретной партнёрки",
    keywords: [
      "royal ace affiliates обзор",
      "betcore affiliates отзывы",
      "blockyield affiliates review",
      "primefx partners отзывы",
      "nutra peak affiliate review",
      "academy flow affiliate program",
    ],
  },
  {
    cluster: "Запросы по монетизации и заработку",
    intent: "Понять способы заработка и модели выплат",
    keywords: [
      "как заработать на партнерках казино",
      "как лить на гемблинг партнерки",
      "revshare или cpa казино",
      "как выбрать gambling affiliate program",
      "способы заработка на affiliate marketing",
      "как монетизировать трафик под казино",
    ],
  },
  {
    cluster: "Информационные SEO-запросы",
    intent: "Получить обучение и инструкции",
    keywords: [
      "как создать сайт обзоров партнерок",
      "seo для affiliate review site",
      "как писать обзоры партнерок",
      "структура сайта под affiliate marketing",
      "как собирать семантику для партнерок казино",
      "контент план для affiliate сайта",
    ],
  },
  {
    cluster: "Запросы по вертикалям",
    intent: "Сравнить условия в смежных нишах",
    keywords: [
      "betting affiliate programs",
      "forex affiliate programs",
      "crypto affiliate programs",
      "dating affiliate programs",
      "nutra affiliate networks",
      "education affiliate programs",
    ],
  },
];

export const contentPlan: ContentPlanItem[] = [
  {
    day: "День 1",
    title: "Лучшие гемблинг партнёрки в 2026 году: рейтинг и сравнение условий",
    targetQuery: "лучшие гемблинг партнерки",
    searchIntent: "Коммерческий",
    cta: "Перейти к каталогу партнёрок",
  },
  {
    day: "День 2",
    title: "Как заработать на casino affiliate programs: модели CPA, RevShare и Hybrid",
    targetQuery: "как заработать на партнерках казино",
    searchIntent: "Информационный",
    cta: "Изучить обучение",
  },
  {
    day: "День 3",
    title: "SEO-структура сайта под affiliate offers: категории, обзоры и money pages",
    targetQuery: "структура сайта под affiliate marketing",
    searchIntent: "Информационный",
    cta: "Открыть обучающий раздел",
  },
  {
    day: "День 4",
    title: "Обзор Royal Ace Affiliates: гео, ставки, выплаты и кому подходит",
    targetQuery: "royal ace affiliates обзор",
    searchIntent: "Брендовый",
    cta: "Открыть карточку партнёрки",
  },
  {
    day: "День 5",
    title: "Какие источники трафика лучше работают на gambling affiliate offers",
    targetQuery: "как лить на гемблинг партнерки",
    searchIntent: "Информационный",
    cta: "Посмотреть кейсы",
  },
  {
    day: "День 6",
    title: "Betting affiliate programs: как выбрать партнёрку под спортивный трафик",
    targetQuery: "betting affiliate programs",
    searchIntent: "Коммерческий",
    cta: "Открыть раздел беттинга",
  },
  {
    day: "День 7",
    title: "Кейс: SEO-витрина казино под LATAM с доходом $18 400",
    targetQuery: "кейс gambling seo",
    searchIntent: "Информационный",
    cta: "Посмотреть все кейсы",
  },
  {
    day: "День 8",
    title: "Как собирать семантическое ядро для affiliate review site",
    targetQuery: "как собирать семантику для партнерок казино",
    searchIntent: "Информационный",
    cta: "Открыть семантическое ядро",
  },
  {
    day: "День 9",
    title: "Обзор BlockYield Affiliates: стоит ли лить крипто-трафик",
    targetQuery: "blockyield affiliates review",
    searchIntent: "Брендовый",
    cta: "Открыть карточку партнёрки",
  },
  {
    day: "День 10",
    title: "RevShare или CPA в гемблинге: какая модель выгоднее",
    targetQuery: "revshare или cpa казино",
    searchIntent: "Информационный",
    cta: "Сравнить программы",
  },
  {
    day: "День 11",
    title: "Forex affiliate programs: как зарабатывать на брокерском трафике",
    targetQuery: "forex affiliate programs",
    searchIntent: "Коммерческий",
    cta: "Открыть раздел форекс",
  },
  {
    day: "День 12",
    title: "Как писать обзоры партнёрок так, чтобы они ранжировались",
    targetQuery: "как писать обзоры партнерок",
    searchIntent: "Информационный",
    cta: "Изучить обучение",
  },
  {
    day: "День 13",
    title: "Обзор BetCore Affiliates: sportsbook-партнёрка под футбольный трафик",
    targetQuery: "betcore affiliates отзывы",
    searchIntent: "Брендовый",
    cta: "Открыть карточку партнёрки",
  },
  {
    day: "День 14",
    title: "Кейс: betting funnel через Telegram и SEO-кластер",
    targetQuery: "telegram betting кейс",
    searchIntent: "Информационный",
    cta: "Посмотреть кейсы",
  },
  {
    day: "День 15",
    title: "Crypto affiliate programs: какие офферы лучше всего монетизируют контент",
    targetQuery: "crypto affiliate programs",
    searchIntent: "Коммерческий",
    cta: "Открыть крипто раздел",
  },
  {
    day: "День 16",
    title: "Как выбрать gambling affiliate program: чеклист для арбитражника",
    targetQuery: "как выбрать gambling affiliate program",
    searchIntent: "Информационный",
    cta: "Открыть гайд",
  },
  {
    day: "День 17",
    title: "Dating affiliate programs: smartlink или direct offers",
    targetQuery: "dating affiliate programs",
    searchIntent: "Коммерческий",
    cta: "Открыть раздел дейтинга",
  },
  {
    day: "День 18",
    title: "Как монетизировать review-сайт: блоки, таблицы, CTA и перелинковка",
    targetQuery: "как монетизировать трафик под казино",
    searchIntent: "Информационный",
    cta: "Перейти к каталогу",
  },
  {
    day: "День 19",
    title: "Обзор PrimeFX Partners: кому подойдёт forex IB и CPA",
    targetQuery: "primefx partners отзывы",
    searchIntent: "Брендовый",
    cta: "Открыть карточку партнёрки",
  },
  {
    day: "День 20",
    title: "Финансовые партнёрки для SEO-трафика: кредиты, карты и финтех",
    targetQuery: "финансовые партнерки",
    searchIntent: "Коммерческий",
    cta: "Открыть финансовый раздел",
  },
  {
    day: "День 21",
    title: "Кейс: crypto-education hub с доходом $12 200",
    targetQuery: "crypto affiliate кейс",
    searchIntent: "Информационный",
    cta: "Посмотреть кейсы",
  },
  {
    day: "День 22",
    title: "Какие страницы должны быть у affiliate-сайта для индексации",
    targetQuery: "seo для affiliate review site",
    searchIntent: "Информационный",
    cta: "Открыть обучение",
  },
  {
    day: "День 23",
    title: "Sweepstakes offers: как работать с high-volume трафиком без бана",
    targetQuery: "sweepstakes offers",
    searchIntent: "Коммерческий",
    cta: "Открыть раздел свипстейков",
  },
  {
    day: "День 24",
    title: "Нутра партнёрки: как оценивать call center и approve rate",
    targetQuery: "nutra affiliate networks",
    searchIntent: "Коммерческий",
    cta: "Открыть нутра раздел",
  },
  {
    day: "День 25",
    title: "Образовательные партнёрки: как монетизировать экспертный контент",
    targetQuery: "education affiliate programs",
    searchIntent: "Коммерческий",
    cta: "Открыть образовательный раздел",
  },
  {
    day: "День 26",
    title: "Как проверять tracking, hold и anti-fraud до запуска трафика",
    targetQuery: "как проверять партнерки перед запуском трафика",
    searchIntent: "Информационный",
    cta: "Открыть гайд",
  },
  {
    day: "День 27",
    title: "File hosting affiliate programs: когда эта вертикаль всё ещё выгодна",
    targetQuery: "file hosting affiliate programs",
    searchIntent: "Коммерческий",
    cta: "Открыть файловый раздел",
  },
  {
    day: "День 28",
    title: "Как оформить FAQ, отзывы и trust-сигналы на affiliate-проекте",
    targetQuery: "как писать faq для affiliate сайта",
    searchIntent: "Информационный",
    cta: "Открыть FAQ",
  },
  {
    day: "День 29",
    title: "Обзор Nutra Peak: COD-офферы, гео и требования к трафику",
    targetQuery: "nutra peak affiliate review",
    searchIntent: "Брендовый",
    cta: "Открыть карточку партнёрки",
  },
  {
    day: "День 30",
    title: "Контент-план на следующий месяц: какие SEO-кластеры масштабировать",
    targetQuery: "контент план для affiliate сайта",
    searchIntent: "Информационный",
    cta: "Посмотреть семантику",
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "Как выбрать партнёрку под SEO-трафик?",
    answer:
      "Смотрите на брендовый спрос, глубину продуктовой линейки, прозрачность статистики, наличие брендовых лендингов, гео и стабильность выплат. Для SEO особенно важны evergreen intent и сильные money pages.",
  },
  {
    question: "Можно ли добавлять новые партнёрки без разработчика?",
    answer:
      "Да. В проекте все карточки, кейсы, guides, FAQ, семантика и контент-план вынесены в единый файл данных, поэтому новые материалы легко добавляются по образцу.",
  },
  {
    question: "Как работают отзывы?",
    answer:
      "Пользователь оставляет ник, оценку и комментарий. Отзыв сохраняется со статусом модерации и не публикуется автоматически до проверки.",
  },
  {
    question: "Этот сайт подходит для индексации?",
    answer:
      "Да. У него раздельные SEO-страницы по категориям, карточки программ, контентные разделы, FAQ, внутренние ссылки и статически рендеримые страницы под поисковые кластеры.",
  },
];
