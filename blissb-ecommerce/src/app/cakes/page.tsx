import type { Metadata, ResolvingMetadata } from "next";
import { Suspense } from "react";
import { CakesContent } from "./CakesContent";
import { getProductsByCategoryAsync, type Product } from "@/data/products";
import { getHero } from "@/services/heroes";

const PAGE_TITLE = "Cakes in Braselton, GA | Bliss-B Desserts";

const PAGE_METADATA: Metadata = {
  title: PAGE_TITLE,
  description: "Custom-made cakes with multiple flavor options, handcrafted for celebrations, birthdays, and special occasions in Braselton, GA.",
  alternates: { canonical: "/cakes" },
};

// Same share preview as the root layout (image, description), with this page's title.
export async function generateMetadata(_props: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  const { openGraph, twitter } = await parent;
  return {
    ...PAGE_METADATA,
    openGraph: { ...openGraph, title: PAGE_TITLE } as Metadata["openGraph"],
    twitter: { ...twitter, title: PAGE_TITLE } as Metadata["twitter"],
  };
}

export default async function CakesPage() {
  // Fetched here (server-side), same reasoning as the Cookies hero: the hero
  // photos and feature sections render with real data on the first paint,
  // with no client-side Strapi round trip to wait on after hydration.
  let cakes: Product[] = [];
  try {
    cakes = await getProductsByCategoryAsync("cakes");
  } catch (error) {
    console.error("Error loading cakes:", error);
  }
  const hero = await getHero("cakes");

  return (
    <Suspense>
      <CakesContent cakes={cakes} hero={hero} />
    </Suspense>
  );
}
