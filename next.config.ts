import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
    poweredByHeader: false,
    reactStrictMode: false,
    devIndicators: false,
};

const withNextIntl = createNextIntlPlugin({
    requestConfig: './locales/request.ts'
})

export default withNextIntl(nextConfig);
