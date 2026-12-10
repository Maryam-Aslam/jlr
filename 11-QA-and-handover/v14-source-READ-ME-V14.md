# JLR Specialist — V14 Content & Pricing Release Handover

## What changed (owner decisions 15 November 2026)

1. **Homepage V14**: compact split hero; exactly three VAT-inclusive consumer starting hooks; “Why Choose JLR Engine Specialist” + REAL photo carousel directly after hero; original engine code explanation preserved; all three engine code tables now show separate rebuild and supply-and-fit columns; five-icon “How It Works” moved ahead of model directory; all 17 model listings have lowest registered rebuild offer where available, plus requested model-specific quote CTA; remaining sections preserved. Title and H1 follow owner's requested wording.
2. **204DTF**: catalogue alias handled within **204DTD**, not a standalone engine-priced page. Configure 301 `/engines/204dtf/` → `/engines/204dtd/`; remove duplicate catalogue entry in schema and sitemap. `05-engine-page-204dtf-alias-redirect.md` is a migration instruction/fallback and MUST NOT be published as an indexable page.
3. **204DTH**: owner confirms it is a distinct offered engine and both original rebuild and supply-and-fit services are available. Keep separate `/engines/204dth/` enquiry page, but no approved price exists in supplied register. Technician must supply OE assembly and VIN/fitment proof before indexing; supplier shared-parts references alone are inadequate.
4. **Volvo 3.2 Si6**: selected Freelander 2 vehicles only, VIN-confirmed, enquiry-only pending technical fitment evidence. Both services available conditionally. No invented fixed or from-price. Remains noindex.
5. **Engine-only**: £3,495 is the owner's newly supplied EX-VAT supply-only hero offer; displayed as **£4,194 VAT-inclusive** at standard UK 20% and shown ONLY in homepage hero. Elsewhere use "Request Current Price & Availability". A real qualifying, currently available unit at that price MUST be documented before indexing the offer; otherwise remove the numeric hero offer.

## Critical pricing contradiction — do not publish without reconciliation

The actual **GARAGE-PRICING-WORKBOOK-v1_3.xlsx** README states owner price inputs **already include VAT** (as recorded on 28 October 2026). V13 presented base figures as VAT-inclusive. Owner has now explicitly said "figures exclude VAT and need compliant consumer display". V14 is therefore a **review draft treating the same figures as EX-VAT bases**, adding 20% VAT to show consumer totals. These figures are NOT newly confirmed customer-payable prices. The registered customer prices must be reconciled with live invoices/quotes before publication; update model, engine, city pages, metadata, any Offer JSON-LD, pricing pages and FAQ figures together.

| Service / group | Underlying owner-declared ex VAT | V14 consumer display incl 20% VAT | Provenance |
|---|---:|---:|---|
| Lowest approved rebuild: 204DTD model application | £3,995 | **£4,794** | SF Price Register (R-LR-008 etc.) |
| Lowest approved supply & fit: 204DTD application | £4,450 | **£5,340** | SF Price Register |
| Homepage hero only: engine-only supply | £3,495 | **£4,194** | Owner statement; not workbook, stock unverified |
| 306DT rebuild | £4,495 | £5,394 | SF Page Lookup |
| 306DT supply & fit | £4,995 | £5,994 | SF Page Lookup |
| AJ126/306PS rebuild | £4,995 | £5,994 | SF Page Lookup |
| AJ126/306PS supply & fit | £5,550 | £6,660 | SF Page Lookup |
| AJ133/508PS rebuild | £6,995 | £8,394 | SF Page Lookup |
| AJ133/508PS supply & fit | £7,750 | £9,300 | SF Page Lookup |

*Review period legal basis*: UK CAP Code and CMA pricing guidance require standard consumer offers to show the VAT-inclusive payable price. Relevant sources: https://www.asa.org.uk/advice-online/compulsory-costs-and-charges-vat.html and https://www.gov.uk/government/publications/price-transparency-cma209/providing-clear-and-accurate-information-about-prices-summary . Also, prices marked "from" must be genuinely attainable, and any additional mandatory charges must be made clear.

## Content changes deliberately NOT applied without proof

- Requested exact meta description mentioned **engine only £3,495**. This conflicts with both "supply-only figure hero only" and consumer VAT-inclusive requirements. Published candidate meta describes rebuild prices incl VAT, not £3,495.
- Owner proposed **40–60% lower than main dealerships**. No dated like-for-like competitor evidence supplied; omitted until validated.
- Owner states **15+ years of experience**. Included but must be verified against real team credentials. The warranty of 12 months unlimited mileage applies only to **original-engine rebuilds**, not donor or engine-only supply.
- User requested buttons "Get Instant [Model] Quote". All 17 draft buttons follow the requested label. **The current form merely submits a lead**, so change them to "Get [Model] Quote" before public launch unless instant model-specific pricing is genuinely returned. Do not mislead consumers.
- Do not claim 204DTH's specific output or assembly interchangeability until complete code/fitment evidence supplied. No fabricated price for 204DTH or Volvo 3.2.

## Engineer / developer release checklist

- [ ] Resolve workbook VAT source conflict with actual owner-approved consumer figures; update all site price components and schemas, including 150 city pages and 17 model pages, from ONE central register.
- [ ] Confirm £4,194 incl VAT supply-only introductory unit is actually available for a qualifying advertised JLR engine; verify stock/conditions/warranty; otherwise delete the hero-only price hook or show quote-only.
- [ ] Confirm technical distinctiveness and VIN/OE fitments of 204DTH, and selected Volvo Si6 applications; retain `noindex` until then.
- [ ] Add server-side 301 for 204DTF; remove from sitemap, separate nav list and all duplicated standalone Offer schema; preserve search references in 204DTD copy.
- [ ] Verify 17 model prices are associated with approved applications, not every model generation. Defender and Freelander source rows have VERIFY / model-level qualification requiring review.
- [ ] Verify verified real workshop images, 15-year credentials, recovery from £70 availability, warranty terms, business/phone details, delivery costs, routes and forms.
- [ ] Wire model buttons to quote form and either implement a true instant valuation or change labels to "Get [Model] Quote".
- [ ] Confirm schema reflects the rendered page and only deployed, public-facing links. Structured data intentionally has **no Offer** until retail price validation completes.
- [ ] Change `index:false` only after full technical, pricing, legal and SEO review; deploy pages from approved routes and verify Sitemap, canonical, internal links and published warranty terms.

## Project impact

This handover updates homepage plus three pending-code decisions and the 204DTD family page. It does NOT silently rewrite the 150 city pages or other 16 engine / 17 model pages. Those need a coordinated price migration after final approved VAT basis is established.
