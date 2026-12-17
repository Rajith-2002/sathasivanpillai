import CollectionView from "@/components/CollectionView";
import { collections } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";

export const metadata = {
  title: "Women's Collection | Silk Sarees, Cotton Sarees, Churidars & Kurtis",
  description:
    "Explore Kanchipuram silk sarees, handloom cotton sarees, festive churidars, and everyday kurtis at RM Sathasivan Pillai, Kuzhithurai.",
};

export default async function WomenPage({ searchParams }) {
  const sp = await searchParams;
  const initialSub = sp?.sub || "All";
  const womenCol = collections.find((c) => c.id === "women");
  const womenProducts = getProductsByCategory("Women");

  return (
    <CollectionView
      title="Women's Collection"
      eyebrow="01 · Women's Department"
      description={womenCol.description}
      heroImage={womenCol.heroImage}
      products={womenProducts}
      subcategories={womenCol.subcategories}
      initialSubcategory={initialSub}
      currentCollectionId="women"
    />
  );
}
