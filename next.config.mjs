/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The old contact page now lives on the home page as the audit form.
  async redirects() {
    return [{ source: "/contact", destination: "/#start", permanent: true }];
  },
};
export default nextConfig;
