import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Supabase 사진 보관함(Storage)의 사진을 화면에 띄울 수 있게 허용
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'rwhdunfpowdojcymssgs.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
};

export default nextConfig;
