import CollectionView from "@/components/CollectionView";
import { getNewArrivals } from "@/data/products";

export const metadata = {
  title: "New In | Fresh Arrivals Across All Collections",
  description:
    "Browse newly arrived Kanchipuram silk sarees, tailored formal shirts, festive kidswear, and wedding styles at RM Sathasivan Pillai, Kuzhithurai.",
};

export default async function NewInPage({ searchParams }) {
  const sp = await searchParams;
  const initialSub = sp?.sub || "All";
  const newProducts = getNewArrivals();

  return (
    <CollectionView
      title="New Arrivals"
      eyebrow="Fresh In Showroom"
      description="Newly curated silk sarees, everyday cottons, crisp men's shirts, festive kidswear, and wedding pieces added across our Kuzhithurai showroom floors."
      heroImage="/images/showroom/showroom-sarees.jpg"
      products={newProducts}
      subcategories={["Women", "Men", "Kids", "Wedding"]}
      initialSubcategory={initialSub}
      currentCollectionId="new-in"
    />
  );
}
