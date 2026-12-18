import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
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
    let apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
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
