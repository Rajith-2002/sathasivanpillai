import CollectionView from "@/components/CollectionView";
import { collections } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";

export const metadata = {
  title: "Men's Collection | Formal Shirts, Casual Shirts, Veshtis & Kurtas",
  description:
    "Shop crisp formal shirts, casual check shirts, silk-cotton veshtis, and festive kurtas at RM Sathasivan Pillai, Kuzhithurai.",
};

export default async function MenPage({ searchParams }) {
  const sp = await searchParams;
  const initialSub = sp?.sub || "All";
  const menCol = collections.find((c) => c.id === "men");
  const menProducts = getProductsByCategory("Men");

  return (
    <CollectionView
      title="Men's Collection"
      eyebrow="02 · Men's Department"
      description={menCol.description}
      heroImage={menCol.heroImage}
      products={menProducts}
      subcategories={menCol.subcategories}
      initialSubcategory={initialSub}
      currentCollectionId="men"
    />
  );
}
