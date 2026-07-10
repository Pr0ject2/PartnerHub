import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export type StoredReview = {
  id: string;
  programSlug: string;
  nickname: string;
  rating: number;
  comment: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
};

const reviewsFile = path.join(process.cwd(), "data", "reviews.json");
const MAX_REVIEWS = 5000;
const MAX_REVIEWS_FILE_BYTES = 2 * 1024 * 1024;

async function ensureReviewsFile() {
  await mkdir(path.dirname(reviewsFile), { recursive: true });

  try {
    await readFile(reviewsFile, "utf8");
  } catch {
    await writeFile(reviewsFile, "[]", "utf8");
  }
}

async function readReviews(): Promise<StoredReview[]> {
  await ensureReviewsFile();
  const raw = await readFile(reviewsFile, "utf8");

  if (Buffer.byteLength(raw, "utf8") > MAX_REVIEWS_FILE_BYTES) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as unknown;

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item): item is StoredReview => {
      if (!item || typeof item !== "object") {
        return false;
      }

      const review = item as Record<string, unknown>;

      return (
        typeof review.id === "string" &&
        typeof review.programSlug === "string" &&
        typeof review.nickname === "string" &&
        typeof review.rating === "number" &&
        typeof review.comment === "string" &&
        (review.status === "PENDING" ||
          review.status === "APPROVED" ||
          review.status === "REJECTED") &&
        typeof review.createdAt === "string"
      );
    });
  } catch {
    return [];
  }
}

async function writeReviews(reviews: StoredReview[]) {
  await writeFile(reviewsFile, JSON.stringify(reviews.slice(0, MAX_REVIEWS), null, 2), "utf8");
}

export async function getApprovedReviews(programSlug: string) {
  const reviews = await readReviews();

  return reviews.filter(
    (review) => review.programSlug === programSlug && review.status === "APPROVED",
  );
}

export async function createPendingReview(input: {
  programSlug: string;
  nickname: string;
  rating: number;
  comment: string;
}) {
  const reviews = await readReviews();
  const duplicateExists = reviews.some((review) => {
    if (review.programSlug !== input.programSlug) {
      return false;
    }

    if (review.nickname !== input.nickname || review.comment !== input.comment) {
      return false;
    }

    const createdAt = Date.parse(review.createdAt);

    return Number.isFinite(createdAt) && Date.now() - createdAt < 24 * 60 * 60 * 1000;
  });

  if (duplicateExists) {
    throw new Error("DUPLICATE_REVIEW");
  }

  const review: StoredReview = {
    id: randomUUID(),
    ...input,
    status: "PENDING",
    createdAt: new Date().toISOString(),
  };

  reviews.unshift(review);
  await writeReviews(reviews);

  return review;
}
