/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['lh3.googleusercontent.com'],
  },
  env: {
    NEXT_PUBLIC_GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    NEXT_PUBLIC_CLOUDFLARE_R2_BUCKET: process.env.CLOUDFLARE_R2_BUCKET,
    NEXT_PUBLIC_CLOUDFLARE_R2_REGION: process.env.CLOUDFLARE_R2_REGION,
  },
}

module.exports = nextConfig
