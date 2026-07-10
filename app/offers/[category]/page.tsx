import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Pill } from "@/app/components/ui";
import { getCategoryBySlug, getOfferCategories, getProgramsByCategory } from "@/lib/site-queries";

export async function generateStaticParams() {
  return getOfferCategories().map((category) => ({ category: category.slug }));
}

export async function generateMetadata(
  props: PageProps<"/offers/[category]">,
): Promise<Metadata> {
  const { category: categorySlug } = await props.params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    return {};
  }

  return {
    title: category.seoTitle,
    description: category.seoDescription,
  };
}

export default async function OfferCategoryPage(props: PageProps<"/offers/[category]">) {
  const { category: categorySlug } = await props.params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  const programs = getProgramsByCategory(category.slug);

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 lg:px-8">
      <section className="rounded-[36px] border border-white/10 bg-[#0f0f11]/92 p-6 lg:p-10">
        <p className="text-xs uppercase tracking-[0.32em] text-[#c9a45c]">{category.name}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white">
          {category.heroTitle}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-white/62">
          {category.heroDescription}
        </p>
      </section>
      <div className="grid gap-4">
        {programs.map((program, index) => (
          <Link
            key={program.slug}
            href={`/offers/${category.slug}/${program.slug}`}
            className="rounded-[30px] border border-white/10 bg-white/5 p-6"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-sm text-[#c9a45c]">#{index + 1}</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">{program.name}</h2>
                <p className="mt-3 text-sm leading-7 text-white/58">{program.excerpt}</p>
              </div>
              <div className="space-y-3">
                <p className="text-sm font-medium text-white">{program.commission}</p>
                <div className="flex flex-wrap gap-2">
                  {program.paymentModels.map((item) => (
                    <Pill key={item}>{item}</Pill>
                  ))}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
