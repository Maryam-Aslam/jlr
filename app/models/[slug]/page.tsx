import { notFound } from "next/navigation";
import Header from "@/components/Header";
import ModelTemplate from "@/components/templates/ModelTemplate";
import { getAllModels, getModelBySlug } from "@/lib/models";
import { buildTemplateData } from "@/lib/modelTemplate";

export async function generateStaticParams() {
  const models = await getAllModels();
  return models.map((m) => ({ slug: m.slug }));
}

export default async function ModelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const model = await getModelBySlug(slug);
  if (!model) notFound();

  return (
    <>
      <Header />
      <main>
        <ModelTemplate data={buildTemplateData(model)} />
      </main>
    </>
  );
}