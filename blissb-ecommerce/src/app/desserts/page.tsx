import type { Metadata, ResolvingMetadata } from "next";
import { IceCream, Snowflake, Sparkles, Utensils } from "lucide-react";
import { CategoryPageTemplate } from "@/components/CategoryPageTemplate";
import { DessertsHero } from "@/components/category/DessertsHero";
import { getProductsByCategoryAsync, type Product } from "@/data/products";
import { getHero } from "@/services/heroes";

const PAGE_TITLE = "Desserts in Braselton, GA | Bliss-B Desserts";

const PAGE_METADATA: Metadata = {
  title: PAGE_TITLE,
  description: "Gourmet individual desserts crafted with precision and care, handmade in Braselton, GA.",
  alternates: { canonical: "/desserts" },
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

export default async function DessertsPage() {
  // Fetched here (server-side), same reasoning as Cookies/Cakes: the hero's
  // photos render with real data on the first paint, no client-side Strapi
  // round trip to wait on after hydration.
  let desserts: Product[] = [];
  try {
    desserts = await getProductsByCategoryAsync("desserts");
  } catch (error) {
    console.error("Error loading desserts:", error);
  }
  const hero = await getHero("desserts");

  return (
    <CategoryPageTemplate
      category="desserts"
      Icon={IceCream}
      hero={<DessertsHero desserts={desserts} hero={hero} />}
      title="Gourmet Desserts"
      categoryLabel="Desserts"
      blurb="Elegant desserts, crafted with the same precision and care as everything we bake. From cookie fries perfect for sharing to individually portioned brownies, cookie cups, and alfajores, each one is designed to be the perfect ending to any occasion."
      infoCards={[
        {
          Icon: Utensils,
          title: "Individual Portions",
          description: "Perfect single servings designed for optimal enjoyment. Each dessert is portioned for the ideal experience.",
        },
        {
          Icon: Snowflake,
          title: "Best Fresh",
          description: "Best consumed within 2-3 days of delivery. Store refrigerated and serve at room temperature.",
        },
        {
          Icon: Sparkles,
          title: "Premium Ingredients",
          description: "Made with authentic ingredients and traditional techniques for exceptional flavor and texture.",
        },
      ]}
    />
  );
}
