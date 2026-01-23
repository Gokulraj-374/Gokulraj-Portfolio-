const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
    output: 'export',
    images: {
        unoptimized: true,
    },
    basePath: isProd ? '/Gokulraj-Portfolio-' : '',
    assetPrefix: isProd ? '/Gokulraj-Portfolio-/' : '',
    env: {
        NEXT_PUBLIC_TEMPLATE_ID: process.env.NEXT_PUBLIC_TEMPLATE_ID,
        NEXT_PUBLIC_SERVICE_ID: process.env.NEXT_PUBLIC_SERVICE_ID,
        NEXT_PUBLIC_PUBLIC_KEY: process.env.NEXT_PUBLIC_PUBLIC_KEY,
        NEXT_PUBLIC_BASE_PATH: isProd ? '/Gokulraj-Portfolio-' : '',
    },
}

module.exports = nextConfig
