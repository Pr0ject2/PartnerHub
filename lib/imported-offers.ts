import rawImportedOffers from "@/data/imported-offers.json";
import type { PartnerProgram } from "./site-data";

function isString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function normalizeStringArray(value: unknown): string[] {
  return isStringArray(value) ? value.filter((item) => item.trim().length > 0) : [];
}

function normalizeTrustScore(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value)) {
    return Math.max(0, Math.min(10, value));
  }

  return 0;
}

function toPartnerProgram(record: unknown): PartnerProgram | null {
  if (!record || typeof record !== "object") {
    return null;
  }

  const item = record as Record<string, unknown>;

  if (
    !isString(item.slug) ||
    !isString(item.name) ||
    !isString(item.category) ||
    !isString(item.network) ||
    !isString(item.tagline) ||
    !isString(item.excerpt) ||
    !isString(item.commission) ||
    !isString(item.payoutFrequency) ||
    !isString(item.minimumPayout)
  ) {
    return null;
  }

  const geos = normalizeStringArray(item.geos);
  const trafficSources = normalizeStringArray(item.trafficSources);
  const paymentModels = normalizeStringArray(item.paymentModels);
  const advantages = normalizeStringArray(item.advantages);
  const suitableFor = normalizeStringArray(item.suitableFor);
  const limitations = normalizeStringArray(item.limitations);

  if (
    !geos.length ||
    !trafficSources.length ||
    !paymentModels.length ||
    !advantages.length ||
    !suitableFor.length ||
    !limitations.length
  ) {
    return null;
  }

  return {
    slug: item.slug,
    name: item.name,
    category: item.category,
    network: item.network,
    tagline: item.tagline,
    excerpt: item.excerpt,
    commission: item.commission,
    geos,
    trafficSources,
    paymentModels,
    payoutFrequency: item.payoutFrequency,
    minimumPayout: item.minimumPayout,
    advantages,
    suitableFor,
    limitations,
    trustScore: normalizeTrustScore(item.trustScore),
  };
}

export function getImportedPrograms(): PartnerProgram[] {
  if (!Array.isArray(rawImportedOffers)) {
    return [];
  }

  const seen = new Set<string>();
  const programs: PartnerProgram[] = [];

  for (const entry of rawImportedOffers) {
    const program = toPartnerProgram(entry);

    if (!program || seen.has(program.slug)) {
      continue;
    }

    seen.add(program.slug);
    programs.push(program);
  }

  return programs;
}
