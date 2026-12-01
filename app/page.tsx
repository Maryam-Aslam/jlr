import Header from "@/components/Header";
import Hero from "@/components/Hero";
import EnginesGlance from "@/components/EnginesGlance";
import PricesSection from "@/components/PricesSection";
import RebuildScope from "@/components/RebuildScope";
import EngineSupply from "@/components/EngineSupply";
import DefenderEngineSale from "@/components/DefenderEngineSale";
import DefenderEngineCatalogue from "@/components/DefenderEngineCatalogue";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <EnginesGlance />
        <PricesSection />
        <RebuildScope />
        <EngineSupply />
        <DefenderEngineSale />
        <DefenderEngineCatalogue />
        {/* Sections 4-11 follow */}
      </main>
    </>
  );
}