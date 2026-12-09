import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: { remotePatterns: [{protocol:"https", hostname:"cdn.shopify.com", pathname:"/s/files/**"}] },
  async redirects() {
    const domain = process.env.SHOPIFY_STORE_DOMAIN;
    const routes = process.env.SHOPIFY_CUSTOMER_CLIENT_ID
      ? ["/account/addresses", "/account/payment", "/account/orders/:id"]
      : ["/account/:path*", "/login"];
    return domain ? routes.map(source => ({
      source, destination: `https://${domain}/account`, permanent: false,
    })) : [];
  },
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
