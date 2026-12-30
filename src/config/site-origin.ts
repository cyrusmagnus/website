import { isIP } from "node:net";

export const DEV_ORIGIN = "http://localhost:4321";

const RESERVED_HOSTNAMES = new Set([
  "localhost",
  "example.com",
  "example.org",
  "example.net",
  "lucenta.xocoweb.workers.dev",
]);
const RESERVED_SUFFIXES = [
  ".localhost",
  ".local",
  ".test",
  ".invalid",
  ".example",
  ".example.com",
  ".example.org",
  ".example.net",
];

export function resolveProductionOrigin(value: string | undefined): string | undefined {
  const input = value?.trim();
  if (!input) return undefined;

  let url: URL;
  try {
    url = new URL(input);
  } catch {
    throw new Error("SITE_URL must be an absolute HTTPS origin.");
  }

  if (url.protocol !== "https:" || url.username || url.password) {
    throw new Error("SITE_URL must use HTTPS and cannot include credentials.");
  }
  if (url.pathname !== "/" || url.search || url.hash) {
    throw new Error("SITE_URL must contain only an origin, without a path, query, or fragment.");
  }

  const hostname = url.hostname
    .toLowerCase()
    .replace(/^\[|\]$/g, "")
    .replace(/\.$/, "");
  if (!hostname.includes(".")) {
    throw new Error("SITE_URL must use a fully qualified public hostname.");
  }
  if (
    isIP(hostname) ||
    RESERVED_HOSTNAMES.has(hostname) ||
    RESERVED_SUFFIXES.some((suffix) => hostname.endsWith(suffix))
  ) {
    throw new Error("SITE_URL cannot use a local, placeholder, or Lucenta preview host.");
  }

  return url.origin;
}

export function requireProductionOrigin(value: string | undefined): string {
  const origin = resolveProductionOrigin(value);
  if (!origin) {
    throw new Error(
      "SITE_URL is required before public release; set the approved HTTPS production origin.",
    );
  }
  return origin;
}
