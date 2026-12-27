import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  skipProxyUrlNormalize: true,
  sassOptions: {
    additionalData: `
      @use "~/src/assets/styles/lib/index.scss" as *;
    `,
  },
  images: {
    deviceSizes: [400, 768, 1024, 1280, 1920, 2048],
    qualities: [100, 75],
  },
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
};

const withNextIntl = createNextIntlPlugin(
  './src/shared/lib/i18n/request.ts',
);

export default withNextIntl(nextConfig);
