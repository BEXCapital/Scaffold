import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable React strict mode for better error detection
  reactStrictMode: true,

  // Optimize images from these domains
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.r2.dev",       // Cloudflare R2
      },
      {
        protocol: "https",
        hostname: "**.cloudflare.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com", // Google OAuth avatars
      },
    ],
    formats: ["image/avif", "image/webp"],
  },

  // Transpile internal packages
  transpilePackages: ["@tr/ui", "@tr/db", "@tr/types"],

  // Headers for security
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(self)",
          },
        ],
      },
    ];
  },

  // Redirect old URLs if needed
  async redirects() {
    return [];
  },

  // Experimental features
  experimental: {
    // Enable typed routes for type-safe navigation
    typedRoutes: true,
    // Optimize package imports
    optimizePackageImports: [
      "lucide-react",
      "framer-motion",
      "@radix-ui/react-dialog",
      "@radix-ui/react-dropdown-menu",
    ],
  },
};

export default nextConfig;
