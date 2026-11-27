import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.NEXT_STANDALONE === "1" ? { output: "standalone" } : {}),
  images: {
    // Only serves the locally generated gradient placeholders in
    // /public/placeholders — never a user- or CMS-supplied SVG.
    dangerouslyAllowSVG: true,
    contentDispositionType: "inline",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  experimental: {
    webpackMemoryOptimizations: true,
    staticGenerationMaxConcurrency: 2,
    staticGenerationMinPagesPerWorker: 25,
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
