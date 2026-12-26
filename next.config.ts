import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /* Serve modern formats — the vision/mission artwork is heavy source PNG. */
    formats: ["image/avif", "image/webp"],
  },
  /* No need to advertise the framework on every response. */
  poweredByHeader: false,
  /* Keep the client demo site out of search results. Vercel adds its own
     noindex to previews, but drops it if one ever gets a custom domain. */
  headers() {
    if (process.env.VERCEL_ENV !== "preview") return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
