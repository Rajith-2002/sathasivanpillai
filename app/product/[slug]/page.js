import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/ProductDetailClient";
import {
  products,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: `${product.name} (${product.productCode})`,
    description: product.description,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product, 4);

  return (
    <ProductDetailClient product={product} relatedProducts={related} />
  );
}
