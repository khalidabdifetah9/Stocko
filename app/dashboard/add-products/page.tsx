import AddProductForm from "@/components/dashboard/add/AddProductForm";

export const metadata = {
  title: "Add Products | Stocko",
  description: "Add new stock and expiry batches to your branch.",
};

export default async function AddProductsPage() {
  // Replace with server-side DB queries for branches, products, and categories
  const branches: string[] = [];
  const products: string[] = [];
  const categories: string[] = [];

  return (
    <div className="flex-1 rounded-[28px] bg-[#DDDFD3]  py-6 lg:px-15 text-forest lg:py-15">
      <header className=" mb-8 flex w-full max-w-3xl flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-grotesk text-4xl font-bold tracking-tight text-forest">
            Add Products
          </h1>
          <p className="mt-1 font-dmsans text-sm text-forest/65">
            Select a branch and product, then log one or more expiry batches.
          </p>
        </div>
      </header>

      {/* Form */}
      <AddProductForm
        branches={branches}
        products={products}
        categories={categories}
      />
    </div>
  );
}
