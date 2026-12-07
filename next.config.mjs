/** @type {import('next').NextConfig} */
const isPreview = process.env.PREVIEW === "1";
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  // only for the Claude preview link (its host reserves "_" names at the root)
  ...(isPreview ? { assetPrefix: '/a' } : {}),
};
export default nextConfig;
