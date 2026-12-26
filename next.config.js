/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  env: {
    NEXT_PUBLIC_HOST_API: process.env.NEXT_PUBLIC_HOST_API,
    S3_ENDPOINT: process.env.S3_ENDPOINT,
    BUCKET_NAME: process.env.BUCKET_NAME,
  },
}

module.exports = nextConfig
