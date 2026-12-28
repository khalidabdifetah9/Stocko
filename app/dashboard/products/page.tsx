import ProductsTableClient from "@/components/dashboard/products/ProductsTableClient";
import type { ProductRow } from "@/components/dashboard/home/types";

export const metadata = {
  title: "Products | Stocko",
  description: "View, search, edit, and mark branch products as sold.",
};

export default async function ProductsPage() {
  // Replace with server-side DB queries when ready
  const products: ProductRow[] = [];
  const categories: string[] = [];
  const branches: string[] = [];

  return (
    <ProductsTableClient
      products={products}
      categories={categories}
      branches={branches}
    />
  );
}
