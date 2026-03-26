import { notFound } from "next/navigation";

import { ExamplePage } from "@/components/examples/ExamplePage";
import { integrations } from "@/data/integrations";

export function generateStaticParams() {
  return integrations.map((i) => ({ id: i.id }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const integration = integrations.find((i) => i.id === id);
  if (!integration) notFound();
  return <ExamplePage integration={integration} />;
}
