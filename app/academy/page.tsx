import Link from "next/link";

import { SectionHeading, Pill } from "../components/ui";
import { getLearningGuides } from "@/lib/site-queries";

export const metadata = {
  title: "Обучение",
  description:
    "Обучающие материалы по SEO, архитектуре партнёрского сайта, монетизации и проверке партнёрских программ.",
};

export default function AcademyPage() {
  const guides = getLearningGuides();

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 lg:px-8">
      <section className="rounded-[36px] border border-white/10 bg-[#0f0f11]/92 p-6 lg:p-10">
        <SectionHeading
          eyebrow="Обучение"
          title="Гайды, которые поддерживают индексацию и повышают доверие к проекту"
          description="Постоянно актуальный контент нужен не только для трафика, но и для того, чтобы путь посетителя выглядел зрелым и экспертным."
        />
      </section>
      <div className="grid gap-4 lg:grid-cols-3">
        {guides.map((guide) => (
          <Link
            key={guide.slug}
            href={`/academy/${guide.slug}`}
            className="rounded-[30px] border border-white/10 bg-white/5 p-6"
          >
            <div className="flex flex-wrap gap-2">
              <Pill>{guide.level}</Pill>
              <Pill>{guide.readTime}</Pill>
            </div>
            <h2 className="mt-4 text-2xl font-semibold text-white">{guide.title}</h2>
            <p className="mt-3 text-sm leading-7 text-white/58">{guide.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
