import Link from "next/link";

import { SectionHeading, Pill } from "../components/ui";
import { getCaseStudies } from "@/lib/site-queries";

export const metadata = {
  title: "Кейсы заработка",
  description:
    "Кейсы заработка на партнёрском трафике: SEO, Telegram, обучающие воронки и контентные хабы.",
};

export default function CasesPage() {
  const cases = getCaseStudies();

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 lg:px-8">
      <section className="rounded-[36px] border border-white/10 bg-[#0f0f11]/92 p-6 lg:p-10">
        <SectionHeading
          eyebrow="Кейсы"
          title="Кейсы заработка, которые мотивируют на действие"
          description="Этот раздел закрывает информационный интент, усиливает доверие и показывает, как партнёрская монетизация работает на практике."
        />
      </section>
      <div className="grid gap-4">
        {cases.map((item) => (
          <Link
            key={item.slug}
            href={`/cases/${item.slug}`}
            className="rounded-[30px] border border-white/10 bg-white/5 p-6"
          >
            <div className="flex flex-wrap gap-2">
              <Pill>{item.vertical}</Pill>
              <Pill>{item.trafficSource}</Pill>
              <Pill>{item.timeline}</Pill>
              <Pill>{item.profit}</Pill>
            </div>
            <h2 className="mt-4 text-2xl font-semibold text-white">{item.title}</h2>
            <p className="mt-3 text-sm leading-7 text-white/58">{item.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
