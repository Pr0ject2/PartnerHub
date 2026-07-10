import { SectionHeading, Pill } from "../components/ui";
import { getSemanticCore } from "@/lib/site-queries";

export const metadata = {
  title: "Семантическое ядро",
  description:
    "Семантическое ядро по affiliate marketing: гемблинг, беттинг, крипта, способы заработка, branded review и контентные запросы.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SemanticsPage() {
  const clusters = getSemanticCore();

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 lg:px-8">
      <section className="rounded-[36px] border border-white/10 bg-[#0f0f11]/92 p-6 lg:p-10">
        <SectionHeading
          eyebrow="Семантика"
          title="Семантическое ядро под affiliate review media"
          description="Ключевые слова подобраны вокруг партнёрских программ казино, брендовых запросов, способов заработка и смежных вертикалей."
        />
      </section>
      <div className="grid gap-4">
        {clusters.map((cluster) => (
          <section key={cluster.cluster} className="rounded-[30px] border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-[#c9a45c]">{cluster.intent}</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{cluster.cluster}</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {cluster.keywords.map((keyword) => (
                <Pill key={keyword}>{keyword}</Pill>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
