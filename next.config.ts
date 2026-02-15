import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* ここで外部画像の許可設定をします */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com', // Unsplashの画像を許可！
      },
    ],
  },
};

export default nextConfig;