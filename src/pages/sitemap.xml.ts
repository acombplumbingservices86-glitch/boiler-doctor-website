import type { APIRoute } from "astro";
import { siteConfig } from "../data/siteConfig";

// Static XML sitemap for the site's pages. Kept as a hand-built route rather
// than @astrojs/sitemap for now, since the whole site is small and static —
// swap to the official integration if/when the Advice Centre articles grow
// this past a size where hand-maintaining it stops making sense.
const areaSlugs = siteConfig.serviceAreas.map((a) => a.toLowerCase());

const staticPages = [
  "/",
  "/about/",
  "/boiler-repairs-breakdowns/",
  "/boiler-servicing/",
  "/new-boiler-installation/",
  "/boiler-care-plans/",
  "/air-conditioning/",
  "/central-heating-radiators/",
  "/power-flushing/",
  "/controls-smart-thermostats/",
  "/gas-safety-landlords/",
  "/reviews/",
  "/real-work/",
  "/advice-centre/",
  "/advice-centre/new-boiler-cost/",
  "/advice-centre/combi-vs-system-boiler/",
  "/advice-centre/why-is-my-boiler-losing-pressure/",
  "/advice-centre/do-i-need-annual-service/",
  "/advice-centre/cp12-landlord-certificate/",
  "/advice-centre/signs-you-need-power-flush/",
  "/advice-centre/boiler-broken-who-to-call/",
  "/advice-centre/elderly-relative-boiler-breakdown/",
  "/advice-centre/who-actually-fixes-your-boiler/",
  "/advice-centre/is-it-a-boiler-emergency/",
  "/advice-centre/emergency-boiler-callout-cost/",
  "/advice-centre/engineer-on-the-way/",
  "/advice-centre/no-heating-no-hot-water/",
  "/advice-centre/boiler-stopped-no-warning/",
  "/advice-centre/boiler-leaking-water/",
  "/advice-centre/thermostat-keeps-going-offline/",
  "/advice-centre/same-day-boiler-repair-york/",
  "/advice-centre/boiler-leak-turn-off-water/",
  "/advice-centre/smell-gas-when-to-call-national-gas-emergency/",
  "/advice-centre/old-boiler-repair-or-replace/",
  "/advice-centre/out-of-hours-boiler-emergencies/",
  "/advice-centre/check-engineer-gas-safe-registered/",
  "/advice-centre/landlord-or-tenant-boiler-repair/",
  "/advice-centre/whats-included-emergency-callout/",
  "/advice-centre/boiler-making-strange-noises/",
  "/advice-centre/why-boilers-break-down-in-winter/",
  "/advice-centre/boiler-leak-location/",
  "/advice-centre/boiler-reset-button/",
  "/advice-centre/turn-boiler-off-while-broken/",
  "/advice-centre/landlord-or-tenant-gas-safety-check/",
  "/advice-centre/elderly-parent-boiler-service/",
  "/advice-centre/engineer-not-turned-up/",
  "/advice-centre/whats-included-boiler-service/",
  "/advice-centre/boiler-fails-service-what-next/",
  "/advice-centre/boiler-service-vs-cp12/",
  "/advice-centre/care-plan-vs-one-off-service/",
  "/advice-centre/boiler-warranty-skipping-service/",
  "/advice-centre/boiler-installation-day-walkthrough/",
  "/advice-centre/landlord-gas-safety-check-penalties/",
  "/advice-centre/best-time-to-book-boiler-service/",
  "/advice-centre/when-was-my-boiler-last-serviced/",
  "/advice-centre/how-far-ahead-book-boiler-service/",
  "/advice-centre/gas-safety-certificate-renewal-lapse/",
  "/advice-centre/engineer-to-service-my-boiler-brand/",
  "/service-areas/",
  "/book-online/",
  "/contact/",
  "/privacy-policy/",
  "/terms-conditions/",
  "/accessibility/",
  "/guides/boiler-price-estimate/",
  "/guides/emergency-boiler-checklist/",
  "/guides/service-reminder/",
  "/guides/ac-sizing-guide/",
  "/guides/ac-business-health-check/",
  "/guides/cp12-reminder/",
];

const areaPages = areaSlugs.flatMap((slug) => [
  `/new-boiler-installation-${slug}/`,
  `/boiler-repairs-${slug}/`,
  `/boiler-servicing-${slug}/`,
  `/air-conditioning-domestic-${slug}/`,
  `/air-conditioning-split-systems-${slug}/`,
  `/air-conditioning-commercial-${slug}/`,
  `/advice-centre/boiler-advice-${slug}/`,
  `/advice-centre/air-conditioning-advice-${slug}/`,
]);

const pages = [...staticPages, ...areaPages];

export const GET: APIRoute = ({ site }) => {
  const base = site?.toString().replace(/\/$/, "") ?? "https://www.the-boiler-doctor.co.uk";
  const urls = pages
    .map((path) => `  <url><loc>${base}${path}</loc></url>`)
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml" },
  });
};
