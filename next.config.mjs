/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/stream',
        destination: 'https://server-void-desafio.vercel.app/stream',
      },
    ];
  },
};
export default nextConfig;