/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === "production";
const repo = "em-barber";

const nextConfig = {
  reactStrictMode: true,
  // Static export so it can be hosted on GitHub Pages.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // Served from https://<user>.github.io/em-barber/ in production.
  basePath: isProd ? `/${repo}` : "",
  assetPrefix: isProd ? `/${repo}/` : "",
};

export default nextConfig;
