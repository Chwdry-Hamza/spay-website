import type { NextConfig } from "next";

// Standard SSR/ISR build — required for CMS-driven dynamic routes (e.g. the
// `[slug]` content-page route, where new pages appear at runtime and would
// not be known to a static-export `generateStaticParams()`).
const nextConfig: NextConfig = {
  trailingSlash: true,
  /*
   * A file under /public never changes without changing its name, so it can be
   * cached for as long as a browser is willing to.
   *
   * NOTE: on the production host these rules do NOT take effect. LiteSpeed
   * serves everything under public/ itself and the request never reaches Node
   * — a public file comes back stamped `x-turbo-charged-by: LiteSpeed`, a
   * /_next/static file does not. The header that actually reaches a reader is
   * set in deploy/htaccess-static.txt. These stay for `next start` and for any
   * host that does route public files through Next.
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

  /*
   * /how-it-works was removed with the 2026 redesign. Its old URLs (English and
   * the eight translations) go permanently to the matching home page, which
   * also keeps the catch-all [slug] route from serving the CMS stub record the
   * page had auto-registered.
   */
  async redirects() {
    return [
      { source: '/how-it-works', destination: '/', permanent: true },
      { source: '/:locale(tr|de|es|pl|pt|fr|ar|ur)/how-it-works', destination: '/:locale/', permanent: true },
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
