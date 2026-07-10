import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Pill } from "@/app/components/ui";
import { getLearningGuideBySlug, getLearningGuides } from "@/lib/site-queries";

export async function generateStaticParams() {
  return getLearningGuides().map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata(
  props: PageProps<"/academy/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const guide = getLearningGuideBySlug(slug);

  if (!guide) {
    return {};
  }

  return {
    title: guide.title,
    description: guide.summary,
  };
}

export default async function AcademyGuidePage(props: PageProps<"/academy/[slug]">) {
  const { slug } = await props.params;
  const guide = getLearningGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-10 lg:px-8">
      <section className="rounded-[36px] border border-white/10 bg-[#0f0f11]/92 p-6 lg:p-10">
        <div className="flex flex-wrap gap-2">
          <Pill>{guide.level}</Pill>
          <Pill>{guide.readTime}</Pill>
        </div>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white">{guide.title}</h1>
        <p className="mt-4 text-base leading-8 text-white/62">{guide.summary}</p>
      </section>
      <section className="rounded-[32px] border border-white/10 bg-white/5 p-6">
        <h2 className="text-2xl font-semibold text-white">План материала</h2>
        <ul className="mt-5 grid gap-4 text-sm leading-8 text-white/62">
          {guide.bullets.map((bullet) => (
            <li key={bullet} className="rounded-[22px] border border-white/10 bg-[#101012] p-4">
              {bullet}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
