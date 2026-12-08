"use client";

import Hero from "@/components/Hero";
import EnginesGlance from "@/components/EnginesGlance";
import PricesSection from "@/components/PricesSection";
import RebuildScope from "@/components/RebuildScope";
import DefenderEngineSale from "@/components/DefenderEngineSale";
import DefenderEngineCatalogue from "@/components/DefenderEngineCatalogue";
import DefenderDiagnosticsAndCosts from "@/components/DefenderDiagnosticsAndCosts";
import FitmentAndRoutes from "@/components/FitmentAndRoutes";
import LogisticsCoverage from "@/components/LogisticsCoverage";
import OrderAndDirectory from "@/components/OrderAndDirectory";
import RelatedRepairsAndFaqs from "@/components/RelatedRepairsAndFaqs";
import type { TemplateData } from "@/lib/modelTemplate";

export default function ModelTemplate({ data }: { data: TemplateData }) {
  return (
    <>
      <Hero data={data.hero} />
      <EnginesGlance data={data.glance} />
      <PricesSection data={data.pricesSection} />
      <RebuildScope data={data.rebuildScope} />

      <DefenderEngineSale data={data.engineSale} />
      <DefenderEngineCatalogue data={data.engineCatalogue} />

      <FitmentAndRoutes data={data.fitmentAndRoutes} />
      <DefenderDiagnosticsAndCosts data={data.diagnosticsAndCosts} />
      <LogisticsCoverage data={data.logisticsCoverage} />
      <OrderAndDirectory data={data.orderAndDirectory} />
      <RelatedRepairsAndFaqs data={data.relatedRepairsAndFaqs} />
    </>
  );
}