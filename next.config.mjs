/** @type {import('next').NextConfig} */
// Framing policy. Default: only this site may frame its own pages
// (X-Frame-Options: SAMEORIGIN), which lets the case studies embed their own
// interactive prototypes while still blocking every other site.
// Set ALLOW_WALL_EMBED=true at deploy time to also allow wallofportfolios.in
// (needed for a Wall of Portfolios listing).
const allowWallEmbed = process.env.ALLOW_WALL_EMBED === "true";
const framingHeader = allowWallEmbed
  ? {
      key: "Content-Security-Policy",
      value: "frame-ancestors 'self' https://www.wallofportfolios.in",
    }
  : { key: "X-Frame-Options", value: "SAMEORIGIN" };

const securityHeaders = [
  { key: "X-Content-Type-Options",   value: "nosniff" },
  framingHeader,
  { key: "X-XSS-Protection",         value: "1; mode=block" },
  { key: "Referrer-Policy",          value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy",       value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig = {
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      // The sandboxed prototype iframe has an opaque origin, so its fonts must
      // be fetchable cross-origin. Public, Apache-licensed Roboto only.
      {
        source: "/prototypes/:path*/fonts/:file*",
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      },
    ];
  },
};

export default nextConfig;
