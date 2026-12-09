import type { AuthOptions } from "next-auth";

const domain = process.env.SHOPIFY_STORE_DOMAIN;
const clientId = process.env.SHOPIFY_CUSTOMER_CLIENT_ID;

export const authOptions: AuthOptions = {
  providers: clientId && domain ? [{
    id: "shopify", name: "Shopify", type: "oauth",
    clientId, client: { token_endpoint_auth_method: "none" },
    wellKnown: `https://${domain}/.well-known/openid-configuration`,
    authorization: { params: { scope: "openid email customer-account-api:full" } },
    checks: ["pkce", "state", "nonce"], idToken: true,
    profile(claims) {
      return { id: claims.sub, name: claims.given_name || claims.name || null, email: claims.email };
    },
  }] : [],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({token,account}) {
      if (account) {
        token.customerAccess = account.access_token;
        token.customerExpires = account.expires_at;
        token.customerIdentity = account.id_token;
      }
      return token;
    },
    async session({session,token}) {
      if (Number(token.customerExpires) <= Date.now()/1000) session.user = undefined;
      return session;
    },
  },
  pages: { signIn: "/login", error: "/login" },
};
