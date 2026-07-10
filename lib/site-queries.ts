import {
  caseStudies,
  contentPlan,
  faqItems,
  learningGuides,
  offerCategories,
  partnerPrograms,
  semanticCore,
  siteName,
  type CaseStudy,
  type ContentPlanItem,
  type FaqItem,
  type LearningGuide,
  type OfferCategory,
  type PartnerProgram,
  type SeoCluster,
} from "./site-data";
import { getImportedPrograms } from "./imported-offers";

function getAllPrograms(): PartnerProgram[] {
  return [...partnerPrograms, ...getImportedPrograms()];
}

export type SearchResult = {
  type: "Партнёрка" | "Кейс" | "Обучение" | "Категория";
  title: string;
  href: string;
  excerpt: string;
};

export function getSiteName() {
  return siteName;
}

export function getOfferCategories(): OfferCategory[] {
  return offerCategories;
}

export function getCategoryBySlug(slug: string) {
  return offerCategories.find((category) => category.slug === slug);
}

export function getPartnerPrograms(): PartnerProgram[] {
  return getAllPrograms();
}

export function getProgramsByCategory(categorySlug: string) {
  return getAllPrograms().filter((program) => program.category === categorySlug);
}

export function getProgramBySlug(slug: string) {
  return getAllPrograms().find((program) => program.slug === slug);
}

export function getCaseStudies(): CaseStudy[] {
  return caseStudies;
}

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}

export function getLearningGuides(): LearningGuide[] {
  return learningGuides;
}

export function getLearningGuideBySlug(slug: string) {
  return learningGuides.find((guide) => guide.slug === slug);
}

export function getSemanticCore(): SeoCluster[] {
  return semanticCore;
}

export function getContentPlan(): ContentPlanItem[] {
  return contentPlan;
}

export function getFaqItems(): FaqItem[] {
  return faqItems;
}

export function getFeaturedPrograms() {
  return [...getAllPrograms()].sort((a, b) => b.trustScore - a.trustScore).slice(0, 6);
}

export function searchSite(query: string): SearchResult[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return [];
  }

  const results: SearchResult[] = [];

  for (const program of getAllPrograms()) {
    const haystack = [
      program.name,
      program.excerpt,
      program.tagline,
      program.category,
      program.commission,
      ...program.geos,
      ...program.trafficSources,
      ...program.paymentModels,
    ]
      .join(" ")
      .toLowerCase();

    if (haystack.includes(normalizedQuery)) {
      results.push({
        type: "Партнёрка",
        title: program.name,
        href: `/offers/${program.category}/${program.slug}`,
        excerpt: program.excerpt,
      });
    }
  }

  for (const category of offerCategories) {
    const haystack = [
      category.name,
      category.shortDescription,
      category.heroTitle,
      category.heroDescription,
    ]
      .join(" ")
      .toLowerCase();

    if (haystack.includes(normalizedQuery)) {
      results.push({
        type: "Категория",
        title: category.name,
        href: `/offers/${category.slug}`,
        excerpt: category.shortDescription,
      });
    }
  }

  for (const caseStudy of caseStudies) {
    const haystack = [
      caseStudy.title,
      caseStudy.summary,
      caseStudy.vertical,
      caseStudy.trafficSource,
      ...caseStudy.lessons,
    ]
      .join(" ")
      .toLowerCase();

    if (haystack.includes(normalizedQuery)) {
      results.push({
        type: "Кейс",
        title: caseStudy.title,
        href: `/cases/${caseStudy.slug}`,
        excerpt: caseStudy.summary,
      });
    }
  }

  for (const guide of learningGuides) {
    const haystack = [guide.title, guide.summary, guide.level, ...guide.bullets]
      .join(" ")
      .toLowerCase();

    if (haystack.includes(normalizedQuery)) {
      results.push({
        type: "Обучение",
        title: guide.title,
        href: `/academy/${guide.slug}`,
        excerpt: guide.summary,
      });
    }
  }

  return results.slice(0, 24);
}
