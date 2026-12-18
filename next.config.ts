import type { NextConfig } from "next"

// Static export for Cloudflare Workers static assets.
// - Redirects live in public/_redirects (next.config redirects are not supported in export).
// - The www → apex redirect is a Cloudflare zone Redirect Rule.
// - Images use pre-generated WebP sizes (scripts/build-images.mjs) via a custom loader.
const nextConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
}

export default nextConfig
