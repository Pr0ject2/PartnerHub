import Link from "next/link";

import { SearchForm } from "./components/search-form";
import { SectionHeading, Pill } from "./components/ui";
import {
  getCaseStudies,
  getFaqItems,
  getFeaturedPrograms,
  getOfferCategories,
} from "@/lib/site-queries";
import {
  getMarketNews,
  getMediaCategories,
  getServiceCategories,
} from "@/lib/media-queries";

export default function HomePage() {
  const featuredPrograms = getFeaturedPrograms();
  const categories = getOfferCategories();
  const cases = getCaseStudies();
  const faq = getFaqItems();
  const mediaCategories = getMediaCategories().slice(0, 3);
  const services = getServiceCategories().slice(0, 3);
  const news = getMarketNews();

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-20 px-4 py-10 lg:px-8 lg:py-14">
      <section className="grid gap-6 rounded-[36px] border border-[#f59d1a]/16 bg-[linear-gradient(180deg,rgba(245,157,26,0.025),rgba(15,15,17,0.965)_16%,rgba(15,15,17,0.94))] p-6 shadow-2xl shadow-black/20 lg:grid-cols-[minmax(0,1.3fr)_minmax(320px,0.7fr)] lg:p-10">
        <div className="grid content-between gap-6">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.32em] text-[#f59d1a]">
              Каталог партнёрских программ
            </p>
            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
              Партнёрские программы, кейсы и обучение по партнёрскому маркетингу
            </h1>
            <p className="max-w-2xl text-base leading-8 text-white/68 md:text-lg">
              Каталог партнёрских программ с обзорами, кейсами, обучающими материалами,
              семантическим ядром и структурой страниц под поисковый трафик.
            </p>
          </div>
          <SearchForm />
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex min-h-[148px] flex-col justify-between rounded-[28px] border border-[#f59d1a]/16 bg-[linear-gradient(180deg,rgba(245,157,26,0.035),rgba(255,255,255,0.02))] p-5">
              <p className="text-3xl font-semibold text-white">{categories.length}</p>
              <p className="mt-2 text-sm text-white/58">вертикалей в каталоге</p>
            </div>
            <div className="flex min-h-[148px] flex-col justify-between rounded-[28px] border border-[#f59d1a]/16 bg-[linear-gradient(180deg,rgba(245,157,26,0.035),rgba(255,255,255,0.02))] p-5">
              <p className="text-3xl font-semibold text-white">{featuredPrograms.length}+</p>
              <p className="mt-2 text-sm text-white/58">подробных обзоров партнёрок</p>
            </div>
            <div className="flex min-h-[148px] flex-col justify-between rounded-[28px] border border-[#f59d1a]/16 bg-[linear-gradient(180deg,rgba(245,157,26,0.035),rgba(255,255,255,0.02))] p-5">
              <p className="text-3xl font-semibold text-white">100%</p>
              <p className="mt-2 text-sm text-white/58">отзывов проходят модерацию</p>
            </div>
          </div>
        </div>
        <div className="grid gap-4 lg:grid-rows-[minmax(0,1fr)_auto]">
          <div className="flex min-h-[268px] flex-col justify-between rounded-[32px] border border-[#f59d1a]/22 bg-[linear-gradient(180deg,rgba(245,157,26,0.11),rgba(12,12,14,0.93))] p-6">
            <p className="text-sm text-[#ffc25b]">О проекте</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">
              Каталог партнёрок и база знаний по арбитражу трафика
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/72">
              На сайте собраны партнёрские программы, обзоры, кейсы, обучающие материалы,
              сервисные категории и новостные блоки по партнёрскому маркетингу.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/offers"
              className="flex min-h-[188px] flex-col justify-between rounded-[28px] border border-[#f59d1a]/16 bg-[linear-gradient(180deg,rgba(245,157,26,0.035),rgba(255,255,255,0.02))] p-5"
            >
              <p className="text-sm text-[#f59d1a]">Каталог</p>
              <h3 className="mt-2 text-xl font-semibold text-white">Партнёрки</h3>
              <p className="mt-2 text-sm leading-7 text-white/58">
                Список программ по вертикалям, моделям выплат и типам трафика.
              </p>
            </Link>
            <Link
              href="/academy"
              className="flex min-h-[188px] flex-col justify-between rounded-[28px] border border-[#f59d1a]/16 bg-[linear-gradient(180deg,rgba(245,157,26,0.035),rgba(255,255,255,0.02))] p-5"
            >
              <p className="text-sm text-[#f59d1a]">Контент</p>
              <h3 className="mt-2 text-xl font-semibold text-white">Обучение</h3>
              <p className="mt-2 text-sm leading-7 text-white/58">
                Постоянно актуальные гайды для индексации и конверсии.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Вертикали"
          title="Категории партнёрских программ"
          description="Отдельные страницы по вертикалям: гемблинг, беттинг, финансы, крипта, нутра и другие направления партнёрского маркетинга."
          actionHref="/offers"
          actionLabel="Открыть каталог"
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/offers/${category.slug}`}
              className="flex min-h-[220px] flex-col rounded-[28px] border border-white/14 bg-white/5 p-6 transition-transform hover:-translate-y-1"
            >
              <p className="text-sm text-[#f59d1a]">{category.name}</p>
              <h3 className="mt-3 text-xl font-semibold text-white">{category.heroTitle}</h3>
              <p className="mt-3 text-sm leading-7 text-white/58">
                {category.shortDescription}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Флагманские программы"
          title="Лучшие партнёрские программы"
          description="Карточки с моделями выплат, гео, источниками трафика, сильными сторонами и отзывами."
        />
        <div className="grid gap-4 lg:grid-cols-2">
          {featuredPrograms.map((program) => (
            <Link
              key={program.slug}
              href={`/offers/${program.category}/${program.slug}`}
              className="grid min-h-[280px] grid-rows-[auto_1fr_auto_auto] rounded-[30px] border border-white/14 bg-[#101012] p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-[#f59d1a]">{program.network}</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">{program.name}</h3>
                </div>
                <div className="rounded-full border border-[#f59d1a]/35 bg-[#f59d1a]/8 px-3 py-1 text-sm text-[#ffc25b]">
                  Рейтинг {program.trustScore}
                </div>
              </div>
              <p className="mt-4 text-sm leading-7 text-white/62">{program.excerpt}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {program.paymentModels.map((item) => (
                  <Pill key={item}>{item}</Pill>
                ))}
              </div>
              <p className="mt-5 text-sm font-medium text-white">{program.commission}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-8">
          <SectionHeading
            eyebrow="Статьи"
            title="Статьи по арбитражу трафика, кейсам и обзорам"
            description="Редакционные рубрики для информационного трафика: арбитраж, кейсы, обзоры, полезные материалы и пошаговые руководства."
            actionHref="/media"
            actionLabel="Открыть статьи"
          />
          <div className="grid gap-4">
            {mediaCategories.map((item) => (
              <Link
                key={item.slug}
                href="/media"
                className="flex min-h-[188px] flex-col rounded-[28px] border border-white/14 bg-white/5 p-6"
              >
                <p className="text-sm text-[#c9a45c]">{item.name}</p>
                <h3 className="mt-2 text-xl font-semibold text-white">{item.focus}</h3>
                <p className="mt-3 text-sm leading-7 text-white/58">{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
        <div className="space-y-8">
          <SectionHeading
            eyebrow="Инфраструктура"
            title="Сервисы и новости для партнёрского маркетинга"
            description="Дополнительные разделы по сервисам, инструментам и рыночным обновлениям в партнёрской индустрии."
            actionHref="/services"
            actionLabel="Открыть сервисы"
          />
          <div className="grid gap-4">
            {services.map((service) => (
              <Link
                key={service.slug}
                href="/services"
                className="flex min-h-[188px] flex-col rounded-[28px] border border-white/14 bg-[#101012] p-6"
              >
                <h3 className="text-xl font-semibold text-white">{service.name}</h3>
                <p className="mt-3 text-sm leading-7 text-white/58">{service.description}</p>
              </Link>
            ))}
          </div>
          <div className="grid gap-4">
            {news.map((item) => (
              <Link
                key={item.slug}
                href="/news"
                className="flex min-h-[136px] flex-col rounded-[24px] border border-white/14 bg-white/5 p-5"
              >
                <div className="flex flex-wrap gap-2">
                  <Pill>{item.label}</Pill>
                  <Pill>{item.date}</Pill>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-white">{item.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Кейсы"
            title="Кейсы заработка на партнёрском трафике"
            description="Раздел с кейсами по SEO, Telegram, educational funnels и другим источникам трафика."
            actionHref="/cases"
            actionLabel="Открыть кейсы"
          />
          <div className="grid gap-4">
            {cases.map((item) => (
              <Link
                key={item.slug}
                href={`/cases/${item.slug}`}
                className="flex min-h-[208px] flex-col rounded-[28px] border border-white/14 bg-white/5 p-6"
              >
                <div className="flex flex-wrap gap-2">
                  <Pill>{item.vertical}</Pill>
                  <Pill>{item.trafficSource}</Pill>
                  <Pill>{item.timeline}</Pill>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/58">{item.summary}</p>
              </Link>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <SectionHeading
            eyebrow="FAQ"
            title="FAQ по партнёркам, трафику и структуре сайта"
            description="Ответы на частые вопросы по выбору партнёрок, отзывам, индексации и работе с контентом."
            actionHref="/faq"
            actionLabel="Открыть FAQ"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {faq.map((item) => (
              <div
                key={item.question}
                className="flex min-h-[208px] flex-col rounded-[28px] border border-white/14 bg-white/5 p-6"
              >
                <h3 className="text-lg font-semibold text-white">{item.question}</h3>
                <p className="mt-3 text-sm leading-7 text-white/58">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
