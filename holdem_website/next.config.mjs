/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Sent with every response. No Content-Security-Policy here: the pages
  // carry inline JSON-LD and analytics scripts, and a policy needs testing
  // against both before it ships.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ]
  },
  async redirects() {
    return [
      {
        source: '/vs/dropoint',
        destination: '/vs/droppoint',
        permanent: true,
      },
      {
        source: '/vs/dropoint/:path*',
        destination: '/vs/droppoint/:path*',
        permanent: true,
      },
      {
        source: '/vs/bucket',
        destination: '/vs',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
