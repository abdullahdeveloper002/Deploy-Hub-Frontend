/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // Tailwind is compiled through PostCSS (postcss.config.mjs), which works with
  // both Turbopack (`npm run dev`) and webpack (`npm run dev:wasm`).
};

export default nextConfig;
