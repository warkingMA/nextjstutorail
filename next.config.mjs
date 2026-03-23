/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'm.media-amazon.com', // Replace with your image host
        port: '',
        pathname: '/**',                // Matches all paths under this domain
      },
    ],
  },
};

export default nextConfig;
