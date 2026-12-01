import Header from "@/components/Header";
import Hero from "@/components/Hero";
import EnginesGlance from "@/components/EnginesGlance";
import PricesSection from "@/components/PricesSection";
import RebuildScope from "@/components/RebuildScope";
import EngineSupply from "@/components/EngineSupply";
import DefenderEngineSale from "@/components/DefenderEngineSale";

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
        {/* Sections 4-11 follow */}
      </main>
    </>
  );
}