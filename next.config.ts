import type { NextConfig } from "next";

// Standard SSR/ISR build — required for CMS-driven dynamic routes (e.g. the
// `[slug]` content-page route, where new pages appear at runtime and would
// not be known to a static-export `generateStaticParams()`).
const nextConfig: NextConfig = {
  trailingSlash: true,
  /*
   * A file under /public never changes without changing its name, so it can be
   * cached for as long as a browser is willing to. It was being sent with a
   * four-hour lifetime, which meant a reader who came back the next morning
   * downloaded every image again.
   *
   * Scoped to the two folders that hold artwork; anything else under /public
   * keeps Next's own default.
   */
  async headers() {
    return [
      {
        source: '/site/:file*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/:file(.*\\.(?:png|jpe?g|webp|avif|svg|ico|woff2?))',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },

  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        // All CMS-uploaded media is served from Cloudinary.
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;
