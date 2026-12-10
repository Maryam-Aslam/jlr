# Jaguar Land Rover Specialist — ALL 226 Variant Money Pages, Two-Part Hero v12

This is a **single consolidated package**, not four separate batches.

## Contents

- `pages/` — 226 Markdown review pages. Every page has a concise two-column primary hero plus an engine-detail panel below.
- `nextjs-data/` — 226 matching JSON payloads. The only content component changed is `sections.VariantHero`.
- `components/` — updated TypeScript page contract, renderer example, and `VariantHeroSplit.example.tsx` reference layout (not a complete deployed app).
- `meta-titles-and-descriptions.csv` — original SEO metadata untouched.
- `source/` — original master inventory and canonical URL registry untouched.
- `qa/` — original validation code and report retained, plus a v12 rerun.
- `00-HERO-MIGRATION-CHANGELOG.csv` — per-page migration record and downstream-content hash.
- `00-QA-REPORT.md` — final hero migration audit and outstanding launch dependencies.
- `00-DEVELOPER-INTEGRATION.md` — precise integration and image/form requirements.

## Design contract

**Panel A, above fold:** left = original H1, one-line engine summary, three concise priced/unpriced service bullets, one VAT line, registration CTA box. Right = vehicle/workshop image slot.

**Panel B, immediately below:** left = accurate engine image slot. Right = complete original intro, qualified symptom examples, 3-option pricing table, work-scope qualification, CTA.

Mobile panel order is declared in Markdown comments and should be implemented responsively. The rest of the page and 11 following components are untouched.

## Important

Real photographs are not included. Asset briefs are placeholders, not evidence of completed repairs. Keep the current pricing authority: approved workbook figures where present; otherwise Price on registration. Do not invent supply-only prices or use fixed uplift arithmetic.
