import CollectionView from "@/components/CollectionView";
import { collections } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";

export const metadata = {
  title: "Kids' Collection | Babywear, Frocks, Boys' Sets & School Wear",
  description:
    "Discover soft babywear, girls' festive frocks, pattu pavadai, boys' ethnic sets, and school wear at RM Sathasivan Pillai, Kuzhithurai.",
};

export default async function KidsPage({ searchParams }) {
  const sp = await searchParams;
  const initialSub = sp?.sub || "All";
  const kidsCol = collections.find((c) => c.id === "kids");
  const kidsProducts = getProductsByCategory("Kids");

  return (
    <CollectionView
      title="Kids' Collection"
      eyebrow="03 · Kids' Department"
      description={kidsCol.description}
      heroImage={kidsCol.heroImage}
      products={kidsProducts}
      subcategories={kidsCol.subcategories}
      initialSubcategory={initialSub}
      currentCollectionId="kids"
    />
  );
}
