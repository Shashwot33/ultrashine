import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const accessCookie = "ultrashine_access";
export const accessDuration = 8 * 60 * 60;

export function requiresSiteAccess() { return process.env.ULTRASHINE_REQUIRE_LOGIN === "true"; }

function config() {
  const password = process.env.ULTRASHINE_ACCESS_PASSWORD;
  const secret = process.env.ULTRASHINE_SESSION_SECRET;
  return password && password.length >= 20 && secret && secret.length >= 32 ? { password, secret } : null;
}

export function accessConfigured() { return config() !== null; }

export function acceptPassword(value: FormDataEntryValue | null) {
  const settings = config();
  if (!settings || typeof value !== "string" || value.length > 256) return false;
  const digest = (input: string) => createHash("sha256").update(input).digest();
  return timingSafeEqual(digest(value), digest(settings.password));
}

function sign(payload: string, secret: string) {
  return createHmac("sha256", secret).update(payload).digest();
}

export function issueAccess() {
  const settings = config();
  if (!settings) throw new Error("Site access is not configured.");
  const payload = (Math.floor(Date.now() / 1000) + accessDuration) + "." + randomBytes(16).toString("hex");
  return payload + "." + sign(payload, settings.secret).toString("base64url");
}

export function hasAccess(token?: string) {
  const settings = config();
  const parts = token?.match(/^(\d{10})\.([a-f0-9]{32})\.([A-Za-z0-9_-]{43})$/);
  if (!settings || !parts || Number(parts[1]) <= Date.now() / 1000) return false;
  const signature = Buffer.from(parts[3], "base64url");
  return signature.length === 32 && timingSafeEqual(signature, sign(parts[1] + "." + parts[2], settings.secret));
}

export function siteDestination(input: unknown) {
  if (typeof input !== "string" || !input.startsWith("/") || /^\/[\/\\]/.test(input)) return "/";
  try {
    const url = new URL(input, "https://ultrashine.invalid");
    if (url.origin !== "https://ultrashine.invalid" || url.pathname.startsWith("//") || url.pathname === "/login" || url.pathname.startsWith("/api/")) return "/";
    return url.pathname + url.search + url.hash;
  } catch { return "/"; }
}
