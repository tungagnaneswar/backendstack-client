import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: { position: "bottom-right" },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  // Optimize bundle size
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion", "shadcn-ui"],
    agentUpgrade: "security",
  },
  async rewrites() {
    // In production proxy mode only NGINX may forward browser requests to Express.
    if (process.env.BEHIND_NGINX === "true") return [];

    let apiUrl = (process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api").replace(/\/+$/, "");
    if (!apiUrl.endsWith('/api')) {
      apiUrl += '/api';
    }
    
    return [
      {
        source: '/api/:path*',
        // Proxy requests to the backend URL
        destination: `${apiUrl}/:path*`,
      },
    ];
  },
};

export default nextConfig;
