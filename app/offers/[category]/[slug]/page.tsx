import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ReviewForm } from "@/app/components/review-form";
import { Pill } from "@/app/components/ui";
import { getApprovedReviews } from "@/lib/reviews";
import {
  getCategoryBySlug,
  getProgramBySlug,
  getPartnerPrograms,
} from "@/lib/site-queries";

export async function generateStaticParams() {
  return getPartnerPrograms().map((program) => ({
    category: program.category,
    slug: program.slug,
  }));
}

export async function generateMetadata(
  props: PageProps<"/offers/[category]/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const program = getProgramBySlug(slug);

  if (!program) {
    return {};
  }

  return {
    title: `${program.name}: обзор партнёрской программы`,
    description: `${program.name}: ${program.excerpt}`,
  };
}

export default async function OfferProgramPage(
  props: PageProps<"/offers/[category]/[slug]">,
) {
  const { category: categorySlug, slug } = await props.params;
  const category = getCategoryBySlug(categorySlug);
  const program = getProgramBySlug(slug);

  if (!category || !program || program.category !== category.slug) {
    notFound();
  }

  const reviews = await getApprovedReviews(program.slug);

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 lg:px-8">
      <section className="rounded-[36px] border border-white/10 bg-[#0f0f11]/92 p-6 lg:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-4xl">
            <p className="text-xs uppercase tracking-[0.32em] text-[#c9a45c]">
              {category.name}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white">
              {program.name}
            </h1>
            <p className="mt-4 text-base leading-8 text-white/62">{program.excerpt}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {program.paymentModels.map((item) => (
                <Pill key={item}>{item}</Pill>
              ))}
              {program.trafficSources.map((item) => (
                <Pill key={item}>{item}</Pill>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] border border-[#c9a45c]/20 bg-[#17120d] p-6">
            <p className="text-sm text-[#f1d6a2]">Рейтинг</p>
            <p className="mt-2 text-5xl font-semibold text-white">{program.trustScore}</p>
            <p className="mt-3 max-w-xs text-sm leading-7 text-white/62">
              Экспертная оценка на основе модели выплат, прозрачности условий, качества кабинета
              и удобства для арбитража и SEO.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-6">
          <div className="rounded-[30px] border border-white/10 bg-white/5 p-6">
            <h2 className="text-2xl font-semibold text-white">Общая информация</h2>
            <dl className="mt-5 grid gap-4 text-sm text-white/68 md:grid-cols-2">
              <div>
                <dt className="text-white/42">Сеть</dt>
                <dd className="mt-2 text-white">{program.network}</dd>
              </div>
              <div>
                <dt className="text-white/42">Комиссия</dt>
                <dd className="mt-2 text-white">{program.commission}</dd>
              </div>
              <div>
                <dt className="text-white/42">Частота выплат</dt>
                <dd className="mt-2 text-white">{program.payoutFrequency}</dd>
              </div>
              <div>
                <dt className="text-white/42">Минимальная выплата</dt>
                <dd className="mt-2 text-white">{program.minimumPayout}</dd>
              </div>
              <div>
                <dt className="text-white/42">Подходящие гео</dt>
                <dd className="mt-2 text-white">{program.geos.join(", ")}</dd>
              </div>
              <div>
                <dt className="text-white/42">Источники трафика</dt>
                <dd className="mt-2 text-white">{program.trafficSources.join(", ")}</dd>
              </div>
            </dl>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-semibold text-white">Плюсы</h3>
              <ul className="mt-4 grid gap-3 text-sm leading-7 text-white/62">
                {program.advantages.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-semibold text-white">Кому подходит</h3>
              <ul className="mt-4 grid gap-3 text-sm leading-7 text-white/62">
                {program.suitableFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-semibold text-white">Ограничения</h3>
              <ul className="mt-4 grid gap-3 text-sm leading-7 text-white/62">
                {program.limitations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="grid gap-6">
          <div className="rounded-[30px] border border-white/10 bg-[#101012] p-6">
            <p className="text-sm text-[#c9a45c]">Краткий вывод</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">{program.tagline}</h2>
            <p className="mt-4 text-sm leading-7 text-white/62">
              Эта карточка оптимизирована под брендовый обзорный запрос. При масштабировании
              добавляй сюда уникальные отзывы, скриншоты кабинета, примеры выплат и сравнительные
              блоки с конкурентами по вертикали.
            </p>
          </div>
          <div className="rounded-[30px] border border-white/10 bg-[#101012] p-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-semibold text-white">Отзывы</h2>
              <Pill>{reviews.length} опубликовано</Pill>
            </div>
            <div className="mt-5 grid gap-4">
              {reviews.length ? (
                reviews.map((review) => (
                  <div key={review.id} className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-medium text-white">{review.nickname}</p>
                      <Pill>{review.rating} / 5</Pill>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-white/62">{review.comment}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm leading-7 text-white/52">
                  Пока нет опубликованных отзывов. Первый отзыв может задать тон доверия к
                  карточке и усилить конверсию на длинных сессиях.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-[32px] border border-white/10 bg-[#0f0f11]/92 p-6 lg:p-8">
        <h2 className="text-2xl font-semibold text-white">Оставить отзыв</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-white/58">
          Никнейм, оценка и комментарий сохраняются в базу и отправляются на модерацию.
          Это помогает поддерживать качество каталога и защищать страницы от спама.
        </p>
        <div className="mt-6">
          <ReviewForm programSlug={program.slug} categorySlug={category.slug} />
        </div>
      </section>
    </div>
  );
}
