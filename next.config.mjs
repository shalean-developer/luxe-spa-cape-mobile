// Kept in step with src/content/locations.ts by tests/content.test.ts.
const heldLocationPaths = [
  "/locations/bantry-bay",
  "/locations/bishopscourt",
  "/locations/clifton",
  "/locations/de-waterkant",
  "/locations/franschhoek",
  "/locations/fresnaye",
  "/locations/gardens",
  "/locations/higgovale",
  "/locations/hout-bay",
  "/locations/llandudno",
  "/locations/mouille-point",
  "/locations/newlands",
  "/locations/oranjezicht",
  "/locations/paarl",
  "/locations/rondebosch",
  "/locations/somerset-west",
  "/locations/stellenbosch",
  "/locations/tamboerskloof",
  "/locations/tokai",
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  devIndicators: false,

  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [65, 70, 75],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.rejuvenationmassage.co.za" }],
        destination: "https://rejuvenationmassage.co.za/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "luxurymspa.co.za" }],
        destination: "https://rejuvenationmassage.co.za/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.luxurymspa.co.za" }],
        destination: "https://rejuvenationmassage.co.za/:path*",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      ...heldLocationPaths.map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      })),
    ];
  },

  webpack: (config, { dev }) => {
    if (dev) {
      config.cache = false;
    }
    return config;
  },
};

export default nextConfig;
