const withBundleAnalyzer = require("@next/bundle-analyzer")({ enabled: process.env.ANALYZE === "true" })

const isStaticExport = process.env.STATIC_EXPORT === "1"

if (!process.env.NEXT_PUBLIC_APP_API_URI) {
  throw new Error("Missing env: NEXT_PUBLIC_APP_API_URI (copy .env.development.example to .env.local)")
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  // "standalone" for Docker (coding standard), "export" for free static hosting
  output: isStaticExport ? "export" : "standalone",
  // folder/index.html per page, so plain web hosting serves clean URLs without rewrite rules
  trailingSlash: isStaticExport,
  images: { unoptimized: isStaticExport, remotePatterns: [] },
}

module.exports = withBundleAnalyzer(nextConfig)
