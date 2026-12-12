// The web address of the site, without a slash at the end. Used by the sitemap
// and robots files, where Google needs the full address.
//
// Set NEXT_PUBLIC_SITE_URL (for example "https://learninghub.example.com") once
// the site is online. On Vercel the production address is picked up on its own.
// Until then it is the local address, which is fine for testing.
export function siteUrl() {
  const set = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (!set) return "http://localhost:3000";
  const full = /^https?:\/\//.test(set) ? set : `https://${set}`;
  return full.replace(/\/+$/, "");
}
