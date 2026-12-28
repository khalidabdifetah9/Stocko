"use client";

import { useState, type FormEvent } from "react";
import BatchRow, { type BatchEntry } from "./BatchRow";
import ProductSearchField from "./ProductSearchField";

export interface AddProductPayload {
  branch: string;
  productName: string;
  category: string;
  batches: Array<{ quantity: number; expiryDate: string }>;
}

interface AddProductFormProps {
  branches?: string[];
  products?: string[];
  categories?: string[];
  onSubmit?: (payload: AddProductPayload) => Promise<void> | void;
}

const createEmptyBatch = (): BatchEntry => ({
  id: crypto.randomUUID(),
  quantity: "",
  expiryDate: "",
});

export default function AddProductForm({
  branches = [],
  products = [],
  categories = [],
  onSubmit,
}: AddProductFormProps) {
  const [branch, setBranch] = useState("");
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [batches, setBatches] = useState<BatchEntry[]>([createEmptyBatch()]);
  const [isSaving, setIsSaving] = useState(false);

  const handleBatchChange = (
    id: string,
    field: "quantity" | "expiryDate",
    value: string
  ) => {
    setBatches((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleAddBatch = () => {
    setBatches((prev) => [...prev, createEmptyBatch()]);
  };

  const handleRemoveBatch = (id: string) => {
    setBatches((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      await onSubmit?.({
        branch,
        productName,
        category,
        batches: batches.map((b) => ({
          quantity: Number(b.quantity),
          expiryDate: b.expiryDate,
        })),
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-6xl flex-col gap-12 rounded-2xl bg-[#FAF4EE] p-6 font-dmsans text-forest lg:p-8"
    >
      {/* Top Row: Branch & Category */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="branch-select"
            className="text-xs font-medium text-forest/70"
          >
            Branch
          </label>
          <select
            id="branch-select"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            required
            className="w-full rounded-xl bg-[#F2ECE6] px-4 py-3.5 text-sm text-forest outline-none focus:ring-2 focus:ring-[#A7E68F]"
          >
            <option value="">Select Branch</option>
            {branches.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="category-select"
            className="text-xs font-medium text-forest/70"
          >
            Category
          </label>
          <select
            id="category-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            className="w-full rounded-xl bg-[#F2ECE6] px-4 py-3.5 text-sm text-forest outline-none focus:ring-2 focus:ring-[#A7E68F]"
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Product Search Combobox */}
      <ProductSearchField
        products={products}
        value={productName}
        onChange={setProductName}
      />

      {/* Divider */}
      <div className="h-px w-full bg-[#0B1D0B]/10" />

      {/* Batches Section */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-grotesk text-base font-semibold text-forest">
            Stock & Expiry Batches
          </h2>
          <span className="text-xs text-forest/55">
            {batches.length} {batches.length === 1 ? "batch" : "batches"}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {batches.map((batch, index) => (
            <BatchRow
              key={batch.id}
              index={index}
              batch={batch}
              canRemove={batches.length > 1}
              onChange={handleBatchChange}
              onRemove={handleRemoveBatch}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleAddBatch}
          className="mt-1 self-start rounded-full border border-[#0B1D0B]/20 px-4 py-2 text-xs font-medium text-forest transition-colors hover:bg-[#F2ECE6]"
        >
          + Add another batch
        </button>
      </div>

      {/* Submit */}
      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={isSaving}
          className="rounded-xl bg-accent px-7 py-3 text-sm font-semibold text-forest transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {isSaving ? "Saving..." : "Save Products"}
        </button>
      </div>
    </form>
  );
}
