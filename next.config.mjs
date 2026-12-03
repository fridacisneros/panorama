/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // La verificación de tipos SÍ se aplica en el build (los tipos están limpios).
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
