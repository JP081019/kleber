/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: [
    '192.168.0.34',
  ],
  async headers() {
    return [...["/brand/logo-kleber-v1.webp","/images/kleber/kleber-sobre-v1.webp","/images/kleber/kleber-online-v1.webp","/images/kleber/kleber-editorial-v1.webp","/brand/jp-creative-v1.webp"].map(source => ({
      source,
      headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
    })), {
      source: '/:path*',
      headers: [
        { key: 'Referrer-Policy', value: 'strict-origin' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
      ],
    }];
  },
};

export default nextConfig;
