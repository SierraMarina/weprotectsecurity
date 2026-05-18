import { withPayload } from "@payloadcms/next/withPayload";
import createNextIntlPlugin from "next-intl/plugin";

/** Initialize next-intl plugin */
const withNextIntl = createNextIntlPlugin();

/** Your base Next.js config */
const baseConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "weprotectsecurity.nl",
        pathname: "/api/media/file/**",
      },
      {
        protocol: "https",
        hostname: "www.weprotectsecurity.nl",
        pathname: "/api/media/file/**",
      },
      {
        protocol: "https",
        hostname: "weprotectsecurity.eu",
        pathname: "/api/media/file/**",
      },
      {
        protocol: "https",
        hostname: "www.weprotectsecurity.eu",
        pathname: "/api/media/file/**",
      },
      {
        protocol: "https",
        hostname: "weprotectsecurity.vercel.app",
        pathname: "/api/media/file/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        pathname: "/api/media/file/**",
      },
    ],
  },

  // Add other config here if needed
  async rewrites() {
    return [
      {
        source: "/:locale/diensten/:path*",
        destination: "/:locale/services/:path*",
      },
      {
        source: "/:locale/over-ons/:path*",
        destination: "/:locale/about/:path*",
      },
      {
        source: "/:locale/offerte-aanvragen/:path*",
        destination: "/:locale/request-a-quote/:path*",
      },
      {
        source: "/:locale/solliciteren/:path*",
        destination: "/:locale/apply/:path*",
      },
      {
        source: "/:locale/privacybeleid/:path*",
        destination: "/:locale/privacy-policy/:path*",
      },
      {
        source: "/:locale/algemene-voorwaarden/:path*",
        destination: "/:locale/terms-and-conditions/:path*",
      },
    ];
  },

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "weprotectsecurity.nl",
          },
        ],
        destination: "https://www.weprotectsecurity.nl/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "weprotectsecurity.eu",
          },
        ],
        destination: "https://www.weprotectsecurity.eu/:path*",
        permanent: true,
      },
      {
        source: "/services/:path*",
        destination: "/diensten/:path*",
        permanent: true,
      },
      {
        source: "/en/diensten/:path*",
        destination: "/en/services/:path*",
        permanent: true,
      },
      {
        source: "/about/:path*",
        destination: "/over-ons/:path*",
        permanent: true,
      },
      {
        source: "/en/over-ons/:path*",
        destination: "/en/about/:path*",
        permanent: true,
      },
      {
        source: "/request-a-quote/:path*",
        destination: "/offerte-aanvragen/:path*",
        permanent: true,
      },
      {
        source: "/en/offerte-aanvragen/:path*",
        destination: "/en/request-a-quote/:path*",
        permanent: true,
      },
      {
        source: "/apply/:path*",
        destination: "/solliciteren/:path*",
        permanent: true,
      },
      {
        source: "/en/solliciteren/:path*",
        destination: "/en/apply/:path*",
        permanent: true,
      },
      {
        source: "/privacy-policy/:path*",
        destination: "/privacybeleid/:path*",
        permanent: true,
      },
      {
        source: "/en/privacybeleid/:path*",
        destination: "/en/privacy-policy/:path*",
        permanent: true,
      },
      {
        source: "/terms-and-conditions/:path*",
        destination: "/algemene-voorwaarden/:path*",
        permanent: true,
      },
      {
        source: "/en/algemene-voorwaarden/:path*",
        destination: "/en/terms-and-conditions/:path*",
        permanent: true,
      },
    ];
  },
};

/** Compose the plugins */
const combinedConfig = withNextIntl(
  withPayload(baseConfig, {
    devBundleServerPackages: false,
  }),
);

export default combinedConfig;
