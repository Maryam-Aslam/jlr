import Header from "@/components/Header";
import ModelTemplate from "@/components/templates/ModelTemplate";
import { getModelBySlug } from "@/lib/models";
import { buildTemplateData } from "@/lib/modelTemplate";

export default async function Home() {
  const model = await getModelBySlug("land-rover-defender");
  if (!model) throw new Error("Missing land-rover-defender.json");

  return (
    <>
      <Header />
      <main>
        <ModelTemplate data={buildTemplateData(model)} />
      </main>
    </>
  );
}