# Baba Ayurved Shopify migration

The draft in [shopify-theme](../shopify-theme/) uses [Shopify Skeleton](https://github.com/Shopify/skeleton-theme/tree/a7a655e79b21e68316c228dc7e437b0b32550888) for the base layout and utility templates. The Baba homepage and commerce templates keep the existing site's cinematic hero, pill navigation, warm surfaces and shelf presentation. The existing Next.js app remains the local visual reference.

## Store setup

1. Connect Shopify CLI to the selected store and run `shopify theme dev --path shopify-theme --store STORE.myshopify.com` for a private development preview. For a persistent review link, upload it as an unpublished theme. [Shopify theme preview documentation](https://shopify.dev/docs/storefronts/themes/tools/cli)
2. Create the approved launch products as drafts first. Confirm handles, variants, photographs, prices, weights, inventory and catalog copy before publishing. Create the approved ritual kits as fixed bundles where eligible. Use the theme's component links to show what's inside each kit and Shopify Bundles to manage inventory and fulfillment. [Shopify Bundles](https://help.shopify.com/en/manual/products/bundles/shopify-bundles)
3. In the homepage editor, assign the featured ritual kit and the other kit records, add their five steps and illustrations, select the Most loved collection, and enter approved assurance and testimonial copy. The draft uses Men, Women and Gut health as category labels. Enter Purusha, Stri and the eventual gut ritual name once approved. The current hero fallback comes from the brand kit and can be replaced by the actual kit photo.
4. Add an approved description and FAQ per product. The theme supports a `custom.faqs` list of metaobject references with `question` and `answer` fields, and a `custom.kit_products` list of product references. Add the selected reviews app's block to the Product section. Map any existing ad destinations to the product URLs before launching campaigns.
5. Set a zero-price flat shipping rate across the approved launch zones and profiles. Include the expected shipping cost in the approved product and kit prices. Test a kit and a mixed basket with delivery addresses in the launch zones before enabling the storefront's free-shipping message. [Shipping rates](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates)
6. Configure the chosen online payment provider in test mode and confirm that checkout offers only approved prepaid methods. Keep Shopify's Cash on Delivery manual payment method inactive until its launch date is approved. Confirm the fulfillment partner and test prepaid order, payment confirmation, shipping and cancellation in Shopify. [Manual payment methods](https://help.shopify.com/en/manual/payments/manual-payments)

## Shrutika call brief

Walk through the homepage in order. Agree on a one-line explanation of Baba, the three kit names, and one clear purchase action per kit. Confirm each kit's contents, five approved steps, short labels and matching illustrations. Collect evidence and wording for the assurance strip, especially “Scientifically backed,” plus approved testimonials and attribution. Confirm featured products, product descriptions and FAQs. Keep the tagline open for sign-off.

## Homepage review

Share the unpublished preview for desktop and mobile review. Ask reviewers to check whether they can tell what Baba is, see the three rituals, and reach a kit product page at a glance. Review the five steps together, check the shortlist of launch products, and confirm the draft's copy, spacing, type, colors and leaf mark against the brand kit. The reference for the Most loved and customer sections is [Amrutam's homepage](https://amrutam.co.in/).

Before cutover, compare the unpublished theme with the existing site and decide which About, Community and wishlist experiences need to carry over. Add the approved pages to the Shopify menu, and test redirects from any old public URLs.
