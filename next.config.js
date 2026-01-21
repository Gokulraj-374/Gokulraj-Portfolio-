const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
    output: 'export',
    images: {
        unoptimized: true,
    },
    basePath: isProd ? '/Gokulraj-Portfolio-' : '',
    assetPrefix: isProd ? '/Gokulraj-Portfolio-/' : '',
    env: {
        TEMPLATE_ID: process.env.TEMPLATE_ID,
        SERVICE_ID: process.env.SERVICE_ID,
        PUBLIC_KEY: process.env.PUBLIC_KEY,
    },
}

module.exports = nextConfig
