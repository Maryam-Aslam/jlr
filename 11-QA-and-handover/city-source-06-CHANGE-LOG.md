# Change log: final fix pass on the 150 city pages (15 Nov 2026)

Nothing was cut. Every page keeps its existing content and length, and gains about 100 words.

1. **New section on every page: "How far is {City} from our Billericay workshop?"** Approximate road miles (computed from city coordinates, so an estimate), drive-in versus recovery guidance by distance band, the three nearest location pages, and a "also handled from this page" line on hub pages. Northern Ireland pages use the verified ferry routes instead of a mileage. Added to markdown, the city data, the Next.js components and types.
2. **22 close or overlapping cities marked "merge"** into a nearby hub (see 04-LAUNCH-PLAN.csv). Their pages are kept but stay noindex; the hub page lists them. Suggested: 301 redirect each to its hub when you go live. That leaves **128 indexable pages: 30 in wave 1 (the first 30 large cities) and 98 in wave 2.**
3. **AJ126 link fixed.** `/engines/aj126/` does not exist; it now points to `/engines/306ps/` (the 3.0 supercharged V6 page) on all pages and previews.
4. **Schema.** All 150 standalone JSON-LD files now have three Service nodes with `valueAddedTaxIncluded: false` on every price, no duplicate FAQPage (the Next.js route emits it), and the route also adds the Service nodes. 
5. **Titles and descriptions** over 60 and 160 characters shortened (0 remaining over).
6. **Route.** Robots now reads from each city's data instead of being hard-coded. Everything still ships noindex. `set_wave_live.py wave1` switches a wave to index,follow when you are ready.
7. **Registry.** `05-city-url-registry-additions.txt` lists all 150 `/locations/{slug}/` URLs to add to the site registry and sitemap.
8. **"No markup" wording** confirmed true by the owner: the carrier is paid directly, nothing added by the workshop. Left in place on all pages.

## Still to do before indexing
- Replace the two photo placeholders; connect and test the registration form.
- Confirm the road-mile estimates and the nearest-pages distances.
- Accountant sign-off on the VAT basis (unchanged).
- Add the new URLs to the registry and sitemap.
