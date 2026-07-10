import Link from "next/link";

import { SectionHeading, Pill } from "../components/ui";
import { getOfferCategories, getPartnerPrograms } from "@/lib/site-queries";

export const metadata = {
  title: "Каталог партнёрок",
  description:
    "Каталог affiliate programs по вертикалям: гемблинг, беттинг, форекс, крипта, нутра, education и другие ниши.",
};

export default function OffersPage() {
  const categories = getOfferCategories();
  const programs = getPartnerPrograms();

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-10 lg:px-8">
      <section className="rounded-[36px] border border-white/10 bg-[#0f0f11]/92 p-6 lg:p-10">
        <SectionHeading
          eyebrow="Партнёрки"
          title="Каталог affiliate programs с нумерацией, общими данными и переходом в детальный обзор"
          description="Страница построена так, чтобы поисковики видели тематические кластеры, а пользователь быстро понимал, где искать нужную вертикаль и payout-модель."
        />
      </section>
      <div className="grid gap-6">
        {categories.map((category) => {
          const items = programs.filter((program) => program.category === category.slug);

          return (
            <section
              key={category.slug}
              className="rounded-[34px] border border-white/10 bg-white/5 p-6"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-sm text-[#c9a45c]">{category.name}</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">{category.heroTitle}</h2>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-white/58">
                    {category.heroDescription}
                  </p>
                </div>
                <Link
                  href={`/offers/${category.slug}`}
                  className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/82"
                >
                  Открыть раздел
                </Link>
              </div>
              <div className="mt-6 grid gap-4">
                {items.map((program, index) => (
                  <Link
                    key={program.slug}
                    href={`/offers/${category.slug}/${program.slug}`}
                    className="grid gap-3 rounded-[26px] border border-white/10 bg-[#101012] p-5 lg:grid-cols-[56px_1.2fr_1fr]"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#c9a45c]/25 bg-[#17120d] text-xl font-semibold text-[#f1d6a2]">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">{program.name}</h3>
                      <p className="mt-2 text-sm leading-7 text-white/58">{program.excerpt}</p>
                    </div>
                    <div className="space-y-3">
                      <p className="text-sm font-medium text-white">{program.commission}</p>
                      <div className="flex flex-wrap gap-2">
                        {program.paymentModels.map((item) => (
                          <Pill key={item}>{item}</Pill>
                        ))}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
