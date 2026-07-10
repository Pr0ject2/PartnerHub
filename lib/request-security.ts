import type { ReadonlyHeaders } from "next/dist/server/web/spec-extension/adapters/headers";

function normalizeHost(value: string) {
  return value.trim().toLowerCase();
}

export function getClientAddress(headersList: ReadonlyHeaders) {
  const forwardedFor = headersList.get("x-forwarded-for");
  const realIp = headersList.get("x-real-ip");

  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();

    if (firstIp) {
      return firstIp;
    }
  }

  if (realIp) {
    return realIp.trim();
  }

  return "unknown";
}

export function isAllowedOrigin(headersList: ReadonlyHeaders) {
  const origin = headersList.get("origin");

  if (!origin) {
    return true;
  }

  const host = headersList.get("x-forwarded-host") ?? headersList.get("host") ?? "";

  if (!host) {
    return false;
  }

  try {
    const originUrl = new URL(origin);
    return normalizeHost(originUrl.host) === normalizeHost(host);
  } catch {
    return false;
  }
}
