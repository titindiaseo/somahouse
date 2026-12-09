import { timingSafeEqual } from "node:crypto";

export function getLiveKitConfig() {
  const url = process.env.NEXT_PUBLIC_LIVEKIT_URL?.trim();
  const apiKey = process.env.LIVEKIT_API_KEY?.trim();
  const apiSecret = process.env.LIVEKIT_API_SECRET?.trim();
  if (!url || !apiKey || !apiSecret) return null;
  const serviceUrl = url.replace(/^wss:/i, "https:").replace(/^ws:/i, "http:");
  return { url, serviceUrl, apiKey, apiSecret };
}

export function creatorKeyIsValid(slug: string, candidate: unknown) {
  if (typeof candidate !== "string" || !candidate) return false;
  let keys: Record<string, string>;
  try {
    keys = JSON.parse(process.env.CAMSESSION_CREATOR_KEYS ?? "{}");
  } catch {
    return false;
  }
  const saved = keys[slug];
  if (typeof saved !== "string" || !saved) return false;
  const expected = Buffer.from(saved);
  const received = Buffer.from(candidate);
  return expected.length === received.length && timingSafeEqual(expected, received);
}
