/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // a URL no route matches gets app/global-not-found.tsx (two root layouts: English and Arabic)
  experimental: { globalNotFound: true },
};
export default nextConfig;
