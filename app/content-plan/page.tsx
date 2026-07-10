import { SectionHeading, Pill } from "../components/ui";
import { getContentPlan } from "@/lib/site-queries";

export const metadata = {
  title: "Контент-план",
  description:
    "Контент-план на 30 дней для affiliate-сайта: SEO статьи, branded обзоры, кейсы и evergreen guides.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ContentPlanPage() {
  const plan = getContentPlan();

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 lg:px-8">
      <section className="rounded-[36px] border border-white/10 bg-[#0f0f11]/92 p-6 lg:p-10">
        <SectionHeading
          eyebrow="Контент-план"
          title="Редакционный календарь на месяц вперёд"
          description="Статьи подобраны так, чтобы захватывать коммерческий, брендовый и информационный спрос, а затем передавать его в каталоги и карточки партнёрок."
        />
      </section>
      <div className="grid gap-4">
        {plan.map((item) => (
          <article key={item.day} className="rounded-[30px] border border-white/10 bg-white/5 p-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm text-[#c9a45c]">{item.day}</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">{item.title}</h2>
              </div>
              <Pill>{item.searchIntent}</Pill>
            </div>
            <p className="mt-4 text-sm leading-7 text-white/58">
              Целевой запрос: {item.targetQuery}
            </p>
            <p className="mt-2 text-sm leading-7 text-white/58">CTA: {item.cta}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
