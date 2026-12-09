import type { NextConfig } from "next";
import { isLocalAccountPreview } from "./src/lib/local-account-preview";

const nextConfig: NextConfig = {
  /* config options here */
  images: { remotePatterns: [{protocol:"https", hostname:"cdn.shopify.com", pathname:"/s/files/**"}] },
  async redirects() {
    const domain = process.env.SHOPIFY_STORE_DOMAIN;
    const routes = process.env.SHOPIFY_CUSTOMER_CLIENT_ID || isLocalAccountPreview()
      ? ["/account/addresses", "/account/payment", "/account/orders/:id"]
      : ["/account/:path*"];
    const hostedRedirects = domain ? routes.map(source => ({
      source, destination: `https://${domain}/account`, permanent: false,
    })) : [];
    if (!isLocalAccountPreview()) return hostedRedirects;

    return [
      { source: "/account", destination: "/login", permanent: false },
      { source: "/account/orders", destination: "/login?orders=1", permanent: false },
      ...hostedRedirects,
    ];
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
