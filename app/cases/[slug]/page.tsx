import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Pill } from "@/app/components/ui";
import { getCaseStudies, getCaseStudyBySlug } from "@/lib/site-queries";

export async function generateStaticParams() {
  return getCaseStudies().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata(
  props: PageProps<"/cases/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const caseStudy = getCaseStudyBySlug(slug);

  if (!caseStudy) {
    return {};
  }

  return {
    title: caseStudy.title,
    description: caseStudy.summary,
  };
}

export default async function CaseStudyPage(props: PageProps<"/cases/[slug]">) {
  const { slug } = await props.params;
  const caseStudy = getCaseStudyBySlug(slug);

  if (!caseStudy) {
    notFound();
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-10 lg:px-8">
      <section className="rounded-[36px] border border-white/10 bg-[#0f0f11]/92 p-6 lg:p-10">
        <div className="flex flex-wrap gap-2">
          <Pill>{caseStudy.vertical}</Pill>
          <Pill>{caseStudy.trafficSource}</Pill>
          <Pill>{caseStudy.timeline}</Pill>
          <Pill>{caseStudy.profit}</Pill>
        </div>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white">
          {caseStudy.title}
        </h1>
        <p className="mt-4 text-base leading-8 text-white/62">{caseStudy.summary}</p>
      </section>
      <section className="rounded-[32px] border border-white/10 bg-white/5 p-6">
        <h2 className="text-2xl font-semibold text-white">Что сработало</h2>
        <ul className="mt-5 grid gap-4 text-sm leading-8 text-white/62">
          {caseStudy.lessons.map((lesson) => (
            <li key={lesson} className="rounded-[22px] border border-white/10 bg-[#101012] p-4">
              {lesson}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
