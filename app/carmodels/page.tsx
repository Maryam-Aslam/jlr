import Header from "@/components/Header";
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

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <EnginesGlance />
        {/* Section 03: rebuild and supply & fit prices */}
        <PricesSection />
        <RebuildScope />

        <DefenderEngineSale />
        <DefenderEngineCatalogue />
      
        {/* Sections 4-11 follow */}
        <FitmentAndRoutes />

          <DefenderDiagnosticsAndCosts />

          <LogisticsCoverage />

          <OrderAndDirectory/>

          <RelatedRepairsAndFaqs />
      </main>
    </>
  );
}
