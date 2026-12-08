const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:4000";

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // Tailwind is compiled through PostCSS (postcss.config.mjs), which works with
  // both Turbopack (`npm run dev`) and webpack (`npm run dev:wasm`).

  // The browser only ever talks to this Next.js app. Anything under /api is
  // forwarded to the Express backend, so the session cookie it sets belongs to
  // this site and no CORS setup is needed.
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${BACKEND_URL}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
