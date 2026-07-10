const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS_PER_WINDOW = 5;

type AttemptBucket = {
  timestamps: number[];
};

const buckets = new Map<string, AttemptBucket>();

function prune(bucket: AttemptBucket, now: number) {
  bucket.timestamps = bucket.timestamps.filter((timestamp) => now - timestamp < WINDOW_MS);
}

export function consumeReviewAttempt(key: string) {
  const normalizedKey = key.trim() || "unknown";
  const now = Date.now();
  const bucket = buckets.get(normalizedKey) ?? { timestamps: [] };

  prune(bucket, now);

  if (bucket.timestamps.length >= MAX_ATTEMPTS_PER_WINDOW) {
    buckets.set(normalizedKey, bucket);

    return {
      allowed: false,
      retryAfterMs: WINDOW_MS - (now - bucket.timestamps[0]),
    };
  }

  bucket.timestamps.push(now);
  buckets.set(normalizedKey, bucket);

  return {
    allowed: true,
    retryAfterMs: 0,
  };
}
