import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { assertSiteUrl } from "./src/lib/site";

const nextConfig: NextConfig = {
  images: {
    /* Serve modern formats — the vision/mission artwork is heavy source PNG. */
    formats: ["image/avif", "image/webp"],
  },
  /* No need to advertise the framework on every response. */
  poweredByHeader: false,
  /* Only the live site (main) belongs in search results. The dev site is the
     production deployment of its own Vercel project, so VERCEL_ENV cannot tell
     the two apart; the branch can. */
  headers() {
    const branch = process.env.VERCEL_GIT_COMMIT_REF;
    if (!branch || branch === "main") return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default function config(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD) assertSiteUrl();
  return nextConfig;
}
