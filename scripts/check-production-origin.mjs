import { requireProductionOrigin } from "../src/config/site-origin.ts";

try {
  console.log(`Production SITE_URL verified: ${requireProductionOrigin(process.env.SITE_URL)}`);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Public release blocked: ${message}`);
  process.exitCode = 1;
}
