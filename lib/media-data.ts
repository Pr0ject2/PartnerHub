export type MediaCategory = {
  slug: string;
  name: string;
  description: string;
  focus: string;
};

export type ServiceCategory = {
  slug: string;
  name: string;
  description: string;
  useCases: string[];
};

export type MarketNewsItem = {
  slug: string;
  title: string;
  summary: string;
  label: string;
  date: string;
};

export type UtilityIdea = {
  name: string;
  description: string;
};

export const mediaCategories: MediaCategory[] = [
  {
    slug: "arbitrage",
    name: "Арбитраж",
    description:
      "Материалы о связках, воронках, подходах к закупке и масштабировании трафика.",
    focus: "Практика запуска и оптимизации кампаний",
  },
  {
    slug: "cases",
    name: "Кейсы",
    description:
      "Разборы запусков с экономикой, источниками трафика, GEO и выводами по масштабированию.",
    focus: "Подтверждение доходности и social proof",
  },
  {
    slug: "beginners",
    name: "Новичкам",
    description:
      "База для тех, кто только входит в affiliate marketing и хочет понимать термины, вертикали и модели выплат.",
    focus: "Онбординг новой аудитории",
  },
  {
    slug: "reviews",
    name: "Обзоры",
    description:
      "Редакционные разборы партнёрок, сервисов, инструментов и affiliate-инфраструктуры.",
    focus: "Коммерческий и брендовый поисковый интент",
  },
  {
    slug: "guides",
    name: "Руководства",
    description:
      "Пошаговые инструкции по SEO, аналитике, построению витрин, перелинковке и монетизации.",
    focus: "Evergreen SEO-трафик",
  },
  {
    slug: "useful",
    name: "Полезное",
    description:
      "Подборки шаблонов, чеклистов и вспомогательных материалов для команды и соло-байеров.",
    focus: "Удержание и повторные визиты",
  },
];

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "cards",
    name: "Платёжки и карты",
    description:
      "Инфраструктура для оплаты рекламных кабинетов, командных расходов и международных сервисов.",
    useCases: ["Facebook Ads", "Google Ads", "TikTok Ads", "Командные расходы"],
  },
  {
    slug: "antidetect",
    name: "Антидетект",
    description:
      "Инструменты для мультиаккаунтинга, изоляции профилей и безопасной командной работы.",
    useCases: ["Фарм", "Мультиаккаунтинг", "Командная работа", "Изоляция браузеров"],
  },
  {
    slug: "cloaking",
    name: "Клоакинг",
    description:
      "Решения для маршрутизации трафика, вайт-пейджей и разграничения сценариев показа.",
    useCases: ["White pages", "Роутинг", "Модерация", "Локализация лендингов"],
  },
  {
    slug: "proxy",
    name: "Прокси",
    description:
      "Резидентские, ISP и datacenter решения для запуска и масштабирования рекламных кампаний.",
    useCases: ["Geo testing", "Фарм", "Стабильные сессии", "Антифрод-подготовка"],
  },
  {
    slug: "trackers",
    name: "Трекеры",
    description:
      "Системы аналитики и маршрутизации, без которых невозможно считать ROI, EPC и качество трафика.",
    useCases: ["Postback", "Split-тесты", "Распределение трафика", "ROI-аналитика"],
  },
  {
    slug: "accounts",
    name: "Аккаунты и расходники",
    description:
      "Экосистема для запуска: аккаунты, прогретые assets, расходники и white pages.",
    useCases: ["Запуск кабинетов", "Командный supply", "Подготовка к запуску"],
  },
];

export const utilityIdeas: UtilityIdea[] = [
  {
    name: "Калькулятор метрик",
    description: "Подсчёт ROI, EPC, CPL, CPA и глубины окупаемости по воронке.",
  },
  {
    name: "Генератор UTM-меток",
    description: "Быстрое создание размеченных ссылок для каналов, объявлений и команд.",
  },
  {
    name: "Проверка редиректов",
    description: "Контроль цепочек переходов, статусов ответа и конечных посадочных страниц.",
  },
  {
    name: "Генератор ников",
    description: "Быстрый вспомогательный инструмент для витрин, тестов и комментариев.",
  },
  {
    name: "Проверка анонимности",
    description: "Базовый контроль цифрового отпечатка перед запуском рекламных сценариев.",
  },
];

export const marketNews: MarketNewsItem[] = [
  {
    slug: "igaming-conference-calendar",
    title: "Календарь ключевых iGaming и affiliate-конференций на сезон",
    summary:
      "Нужный раздел для тех, кто ездит за нетворком, прямыми рекламодателями и новыми сделками по вертикалям.",
    label: "События",
    date: "Июль 2026",
  },
  {
    slug: "telegram-risk-and-monetization",
    title: "Что происходит с Telegram-монетизацией и рекламными рисками",
    summary:
      "Новостной блок помогает закрывать быстрый спрос вокруг источников трафика, блокировок и рабочих форматов.",
    label: "Трафик",
    date: "Июль 2026",
  },
  {
    slug: "market-tools-and-infra",
    title: "Какие сервисы и расходники сейчас критичны для affiliate-команд",
    summary:
      "Подборка по инфраструктуре: карты, антидетект, прокси, трекеры и командные процессы.",
    label: "Инфраструктура",
    date: "Июль 2026",
  },
];
