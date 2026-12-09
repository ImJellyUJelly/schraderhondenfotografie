import type { NextConfig } from "next";

const netlifyBuild = process.env.NETLIFY_BUILD === "true" || process.env.NETLIFY === "true";

const nextConfig: NextConfig = {
  // Public SEO settings only. Mail credentials remain server runtime secrets.
  env: {
    CONTACT_MODE: process.env.CONTACT_MODE || (netlifyBuild ? "netlify" : "email"),
    SITE_PUBLIC_URL: process.env.SITE_PUBLIC_URL || "https://www.schraderfotografie.nl",
    SITE_INDEXABLE: process.env.SITE_INDEXABLE || (process.env.CONTEXT === "production" ? "true" : "false"),
  },
};

export default nextConfig;
