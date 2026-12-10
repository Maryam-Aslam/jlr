# Developer notes — VariantHero split layout

- The page remains on schema `variant-v2` and keeps the **same 12 top-level components**.
- Only `sections.VariantHero` was extended, with `layoutVersion: split-hero-v1`, `primary` and `detail`.
- Use `VariantHeroSplit.example.tsx` for a responsive reference. It is an implementation example, not a deployed application. Connect its `onRegistrationSubmit` callback to the existing registration lookup and lead-enquiry flow (including contact details and consent handling).
- Panel A desktop: text and registration form left, garage photograph right. Panel B: identified engine photograph left, complete original introduction and service-price comparison right. On mobile, maintain each panel's natural content order.
- **Do not add a second H1** or move the new H2 above the hero.
- The original `h1`, `intro`, three `priceOptions`, CTA paths and VAT line remain available in the hero object for compatibility and audit. When rendering the split hero, use the `primary` and `detail` objects—not the original `intro` twice.
- To prevent duplicate visible information, render the table in panel B and leave the existing `VariantServicePricing` below intact; the two serve different conversion positions, which was specifically requested.
- No real images are included. Both new photo slots use null `src` and `alt` pending accurate, licensed assets. Do not publish the placeholder boxes, developer notes or test labels. Do not portray generated images as genuine completed customer repairs.
- Engine-only supply always uses `Request Current Price & Availability`. Do not silently derive new prices from badge or code.
- Metadata, canonical URLs and all eleven sections after `VariantHero` must not change as part of this migration.
- The source package's original price and consumer-law compliance sign-offs remain outstanding where flagged.
