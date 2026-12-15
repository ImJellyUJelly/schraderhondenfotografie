import type { NextConfig } from "next";

const netlifyBuild = process.env.NETLIFY_BUILD === "true" || process.env.NETLIFY === "true";

const pagesBuild = process.env.PAGES_BUILD === "true";

const nextConfig: NextConfig = {
  ...(pagesBuild ? { output: "export", images: { unoptimized: true } } : {}),
  // These values are public and are embedded during the build. Never put secrets here.
  env: {
    CONTACT_MODE: pagesBuild ? "external" : (netlifyBuild ? "netlify" : "external"),
    CONTACT_FORM_URL: process.env.CONTACT_FORM_URL || "",
    SITE_PUBLIC_URL: process.env.SITE_PUBLIC_URL || "https://schraderfotografie.nl",
    SITE_INDEXABLE: process.env.SITE_INDEXABLE || (pagesBuild || process.env.CONTEXT === "production" ? "true" : "false"),
  },
};

export default nextConfig;
