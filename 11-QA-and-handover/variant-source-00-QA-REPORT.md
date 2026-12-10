# 226 Variant Hero Split — Consolidated QA and Change Report

**Result:** PASS for content integrity. 226 of 226 hero components migrated.

**Original source validator rerun:** 0 hard failures, 4 pre-existing look-alike engine-code warnings (V-029, V-108, V-123, V-155); 7% long-sentence repetition, below the 25% threshold.

## Strict invariants checked

- 226 unique variant JSON payloads and matching Markdown pages.
- **All eleven downstream component bodies are byte-for-byte unchanged**, from `VariantQuickFacts` onward (per-page SHA-256 recorded in change log).
- Original meta title, meta description, canonical, identity, keyword clusters, technical claims, FAQs, internal links, pricing options, warranty wording and build-only sign-off flags retained.
- Original hero introductory text copied exactly into the new `VariantHeroDetail.originalIntro` field and the second Markdown panel.
- One H1 inside `VariantHeroPrimary` and two hero sub-parts inside the single original top-level `VariantHero` component.
- Every page retains exactly 12 top-level components, in the original order.
- All three service options in each hero, registration CTA and two image placeholders, with no claim that authentic photographs have been supplied.
- All price displays in the hero match the original master-backed `VariantHero.priceOptions`.
- **87 workbook-priced** pages preserve exact rebuild/fitted pairs; **139 quote-only** pages preserve `Price on registration`. Engine-only always requests current price and availability.
- SEO price hooks and `Price on registration` meta wording unchanged.
- Source images are NOT bundled; media slots must be populated from verified vehicle and engine photographs before publication.
- `schemaVersion` remains `variant-v2`. The TypeScript `VariantHero` contract now requires `primary`, `detail` and `layoutVersion`. Implementation teams must update their component code accordingly.

## Editorial notes

The new compact primary hero is uniform across the 226 pages. The second hero panel preserves the *entire original introductory paragraph* and adds short, clearly qualified symptom examples, a three-option price table, a standard work-scope qualification and a CTA. These are hero-only additions, **not edits to downstream content**.

Quote-only policy remains as last approved by Claude: no invented prices. The short hero uses the phrase **Price on registration** for rebuild and supply & fit in those pages.

## Launch dependencies not changed by this migration

- Existing technical-verification flags and price/consumer-law publication requirements.
- Genuine image sourcing, accurate alt text, GDPR-compliant form implementation and backend handling.
- Developer work to implement the responsive, two-part layout and real registration form.
