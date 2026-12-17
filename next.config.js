/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Serve resized AVIF/WebP instead of multi-MB PNGs.
    formats: ["image/avif", "image/webp"],
  },
};

module.exports = nextConfig;
