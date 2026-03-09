/** @type {import('next').NextConfig} */
const nextConfig = {
    // Removed output: 'export' because Railway handles Node.js hosting natively
    images: {
        unoptimized: true
    }
};

export default nextConfig;
