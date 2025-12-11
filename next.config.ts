import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // 暂时禁用reactCompiler以解决hydration错误
  reactCompiler: true,
  reactStrictMode: false,
};

export default nextConfig;