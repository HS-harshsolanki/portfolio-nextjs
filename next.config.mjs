/** @type {import('next').NextConfig} */
// Framing policy. Default: nobody may embed this site (X-Frame-Options: DENY).
// Set ALLOW_WALL_EMBED=true at deploy time to allow only this site and
// wallofportfolios.in to frame it (needed for a Wall of Portfolios listing).
const allowWallEmbed = process.env.ALLOW_WALL_EMBED === "true";
const framingHeader = allowWallEmbed
  ? {
      key: "Content-Security-Policy",
      value: "frame-ancestors 'self' https://www.wallofportfolios.in",
    }
  : { key: "X-Frame-Options", value: "DENY" };

const securityHeaders = [
  { key: "X-Content-Type-Options",   value: "nosniff" },
  framingHeader,
  { key: "X-XSS-Protection",         value: "1; mode=block" },
  { key: "Referrer-Policy",          value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy",       value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig = {
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
