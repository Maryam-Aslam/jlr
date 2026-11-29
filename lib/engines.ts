export type EngineEntry = {
  slug: string;
  generation: "L316" | "L663";
  years: string;
  name: string;
  detail: string;
  fuel: "Diesel" | "Petrol" | "Hybrid";
  code: string;
  /** Starting prices incl. VAT, in GBP. */
  rebuild: number;
  supplyFit: number;
  image: "puma" | "i4" | "i6";
};

/**
 * Engine-code directory (handover Section 02, "Section 2.1" mockup).
 * Values are copied from the mockup. CHECK with the client before launch:
 *  - the handover says "eight engine entries", the mockup shows nine
 *  - V8 price (£13,980 / £15,540) differs from Section 03 (from £8,394 / £9,300)
 *  - Ingenium prices differ from Section 06 (£5,994 / £6,660)
 *  - P400e / V8 codes (HY204, SCV8) differ from Section 06 (PT204, 508PS)
 */
export const ENGINES: EngineEntry[] = [
  { slug: "22dt", generation: "L316", years: "2012–2016", name: "2.2 TDCi Puma", detail: "(90, 110, 130)", fuel: "Diesel", code: "22DT", rebuild: 4794, supplyFit: 5340, image: "puma" },
  { slug: "204dta", generation: "L663", years: "2020–2022", name: "D200 / D240", detail: "(2.0 four-cylinder)", fuel: "Diesel", code: "204DTA", rebuild: 5394, supplyFit: 5994, image: "i4" },
  { slug: "dt306", generation: "L663", years: "2021–2026", name: "D200 / D250 / D300 / D350", detail: "(3.0 six-cylinder)", fuel: "Diesel", code: "DT306", rebuild: 7200, supplyFit: 7980, image: "i6" },
  { slug: "22dd", generation: "L316", years: "2012–2016", name: "2.2 TDCi Puma", detail: "(110, 130)", fuel: "Diesel", code: "22DD", rebuild: 4794, supplyFit: 5340, image: "puma" },
  { slug: "pt204", generation: "L663", years: "2020–2024", name: "P300", detail: "(2.0 four-cylinder)", fuel: "Petrol", code: "PT204", rebuild: 5994, supplyFit: 6540, image: "i4" },
  { slug: "pt306", generation: "L663", years: "2021–2026", name: "P400", detail: "(3.0 six-cylinder)", fuel: "Petrol", code: "PT306", rebuild: 7980, supplyFit: 8760, image: "i6" },
  { slug: "22d", generation: "L316", years: "2012–2016", name: "2.2 TDCi Puma", detail: "(90)", fuel: "Diesel", code: "22D", rebuild: 4794, supplyFit: 5340, image: "puma" },
  { slug: "hy204", generation: "L663", years: "2020–2026", name: "P400e", detail: "(2.0 plug-in hybrid)", fuel: "Hybrid", code: "HY204", rebuild: 6540, supplyFit: 7200, image: "i4" },
  { slug: "scv8", generation: "L663", years: "2022–2026", name: "5.0 Supercharged V8", detail: "(V8 petrol)", fuel: "Petrol", code: "SCV8", rebuild: 13980, supplyFit: 15540, image: "i6" },
];

export const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;