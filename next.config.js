/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static: every page is built at deploy time and served from Netlify's CDN,
  // so normal traffic never runs a serverless function.
  output: 'export',
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  // Redirects live in netlify.toml: a static export cannot serve them.
};

export default nextConfig;

