import { SectionHeading, Pill } from "../components/ui";
import { getMediaCategories } from "@/lib/media-queries";

export const metadata = {
  title: "Статьи",
  description:
    "Редакционные рубрики по арбитражу трафика, кейсам, обзорам, гайдам и полезным материалам по партнёрскому маркетингу.",
};

export default function MediaPage() {
  const categories = getMediaCategories();

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 lg:px-8">
      <section className="rounded-[36px] border border-white/10 bg-[#0f0f11]/92 p-6 lg:p-10">
        <SectionHeading
          eyebrow="Статьи"
          title="Статьи по арбитражу трафика и партнёрскому маркетингу"
          description="Рубрики для информационного трафика: арбитраж, кейсы, обзоры, руководства, полезные материалы и база для новичков."
        />
      </section>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <article
            key={category.slug}
            className="rounded-[30px] border border-white/10 bg-white/5 p-6"
          >
            <Pill>{category.focus}</Pill>
            <h2 className="mt-4 text-2xl font-semibold text-white">{category.name}</h2>
            <p className="mt-3 text-sm leading-7 text-white/58">{category.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
