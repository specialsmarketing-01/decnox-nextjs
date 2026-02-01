/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/services/web-development', destination: '/services/website-design-development', permanent: true },
      { source: '/services/digital-marketing', destination: '/services/social-media-marketing', permanent: true },
      { source: '/services/branding', destination: '/services/graphic-design', permanent: true },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
}

module.exports = nextConfig
