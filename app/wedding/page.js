import CollectionView from "@/components/CollectionView";
import { collections } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";

export const metadata = {
  title: "Wedding Collection | Bridal Silk Sarees, Groom Sets & Reception Wear",
  description:
    "Explore bridal Kanchipuram silk sarees, groom kasavu veshti & silk shirt sets, reception outfits, and family wedding sets at RM Sathasivan Pillai, Kuzhithurai.",
};

export default async function WeddingPage({ searchParams }) {
  const sp = await searchParams;
  const initialSub = sp?.sub || "All";
  const weddingCol = collections.find((c) => c.id === "wedding");
  const weddingProducts = getProductsByCategory("Wedding");

  return (
    <CollectionView
      title="Wedding Collection"
      eyebrow="04 · Bridal & Muhurtham"
      description={weddingCol.description}
      heroImage={weddingCol.heroImage}
      products={weddingProducts}
      subcategories={weddingCol.subcategories}
      initialSubcategory={initialSub}
      currentCollectionId="wedding"
      promoTitle="Planning a family wedding shopping visit?"
      promoText="Message our Kuzhithurai showroom on WhatsApp before you arrive so our senior stylists can keep bridal silks, groom sets, and coordinated family combos ready for your visit."
    />
  );
}
