import createNextIntlPlugin from "next-intl/plugin";

// Menus and buttons in many languages (src/i18n, messages/).
const withNextIntl = createNextIntlPlugin("./src/i18n/request.js");

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // The browser must ask for the service worker afresh, so a fix to it arrives.
  async headers() {
    return [{ source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache" }] }];
  },
  // Tailwind is compiled through PostCSS (postcss.config.mjs), which works with
  // both Turbopack (`npm run dev`) and webpack (`npm run dev:wasm`).
};

export default withNextIntl(nextConfig);
