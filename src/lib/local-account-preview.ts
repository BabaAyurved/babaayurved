export function isLocalAccountPreview() {
  return process.env.BABA_LOCAL_ACCOUNT_PREVIEW === "1" &&
    !process.env.VERCEL &&
    !process.env.SHOPIFY_CUSTOMER_CLIENT_ID;
}
