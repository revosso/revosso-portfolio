/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // Screenshots are resized ahead of time; see lib/image-loader.ts for why.
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
  allowedDevOrigins: ["revosso.local", "manage.revosso.local"],
  // Metadata is static, so render it in <head> for every client instead of streaming it into <body>.
  htmlLimitedBots: /.*/,
  devIndicators: false,
}

export default nextConfig
