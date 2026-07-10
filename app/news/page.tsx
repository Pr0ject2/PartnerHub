import { SectionHeading, Pill } from "../components/ui";
import { getMarketNews } from "@/lib/media-queries";

export const metadata = {
  title: "Новости",
  description:
    "Рыночные обновления, события, конференции и инфраструктурные темы для партнёрского маркетинга и арбитража трафика.",
};

export default function NewsPage() {
  const news = getMarketNews();

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 lg:px-8">
      <section className="rounded-[36px] border border-white/10 bg-[#0f0f11]/92 p-6 lg:p-10">
        <SectionHeading
          eyebrow="Новости"
          title="Новости партнёрского маркетинга и арбитража трафика"
          description="События, рыночные обновления, конференции и инфраструктурные темы по партнёрской индустрии."
        />
      </section>
      <div className="grid gap-4">
        {news.map((item) => (
          <article key={item.slug} className="rounded-[30px] border border-white/10 bg-white/5 p-6">
            <div className="flex flex-wrap gap-2">
              <Pill>{item.label}</Pill>
              <Pill>{item.date}</Pill>
            </div>
            <h2 className="mt-4 text-2xl font-semibold text-white">{item.title}</h2>
            <p className="mt-3 text-sm leading-7 text-white/58">{item.summary}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
