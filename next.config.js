/** @type {import('next').NextConfig} */
const nextConfig = {
    // Конфигурация для компонента next/image
    images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'images.unsplash.com',
        },
        {
          protocol: 'https',
          hostname: 'via.placeholder.com',
        },
      ],
    },
  }
  
  module.exports = nextConfig