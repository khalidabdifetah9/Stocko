"use client";

import { useState, type FormEvent } from "react";
import type { ProductRow } from "@/components/dashboard/home/types";

interface EditProductModalProps {
  product: ProductRow;
  branches?: string[];
  categories?: string[];
  onClose: () => void;
  onSave?: (updated: ProductRow) => Promise<void> | void;
}

export default function EditProductModal({
  product,
  branches = [],
  categories = [],
  onClose,
  onSave,
}: EditProductModalProps) {
  const [name, setName] = useState(product.name);
  const [category, setCategory] = useState(product.category);
  const [branch, setBranch] = useState(product.branch);
  const [remaining, setRemaining] = useState(product.remaining);
  const [countdown, setCountdown] = useState(product.countdown);
  const [estimatedValueUsd, setEstimatedValueUsd] = useState(
    String(product.estimatedValueUsd)
  );
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await onSave?.({
        ...product,
        name,
        category,
        branch,
        remaining,
        countdown,
        estimatedValueUsd: Number(estimatedValueUsd) || 0,
      });
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 font-dmsans">
      <div className="w-full max-w-lg rounded-[24px] bg-[#FAF4EE] p-6 text-forest shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-grotesk text-xl font-bold text-forest">
            Edit Product
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-3 py-1 text-xs font-medium text-forest/60 hover:bg-[#F2ECE6] hover:text-forest"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-forest/70">
              Product Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="rounded-xl bg-[#F2ECE6] px-4 py-2.5 text-sm text-forest outline-none focus:ring-2 focus:ring-[#A7E68F]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-forest/70">
                Category
              </label>
              {categories.length > 0 ? (
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="rounded-xl bg-[#F2ECE6] px-4 py-2.5 text-sm text-forest outline-none focus:ring-2 focus:ring-[#A7E68F]"
                >
                  <option value={category}>{category}</option>
                  {categories
                    .filter((c) => c !== category)
                    .map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="rounded-xl bg-[#F2ECE6] px-4 py-2.5 text-sm text-forest outline-none focus:ring-2 focus:ring-[#A7E68F]"
                />
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-forest/70">
                Branch
              </label>
              {branches.length > 0 ? (
                <select
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="rounded-xl bg-[#F2ECE6] px-4 py-2.5 text-sm text-forest outline-none focus:ring-2 focus:ring-[#A7E68F]"
                >
                  <option value={branch}>{branch}</option>
                  {branches
                    .filter((b) => b !== branch)
                    .map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="rounded-xl bg-[#F2ECE6] px-4 py-2.5 text-sm text-forest outline-none focus:ring-2 focus:ring-[#A7E68F]"
                />
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-forest/70">
                Remaining
              </label>
              <input
                type="text"
                value={remaining}
                onChange={(e) => setRemaining(e.target.value)}
                required
                className="rounded-xl bg-[#F2ECE6] px-4 py-2.5 text-sm text-forest outline-none focus:ring-2 focus:ring-[#A7E68F]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-forest/70">
                Count Down
              </label>
              <input
                type="text"
                value={countdown}
                onChange={(e) => setCountdown(e.target.value)}
                className="rounded-xl bg-[#F2ECE6] px-4 py-2.5 text-sm text-forest outline-none focus:ring-2 focus:ring-[#A7E68F]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-forest/70">
                Est. Value (USD)
              </label>
              <input
                type="number"
                min={0}
                step="0.01"
                value={estimatedValueUsd}
                onChange={(e) => setEstimatedValueUsd(e.target.value)}
                className="rounded-xl bg-[#F2ECE6] px-4 py-2.5 text-sm text-forest outline-none focus:ring-2 focus:ring-[#A7E68F]"
              />
            </div>
          </div>

          <div className="mt-2 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-[#F2ECE6] px-5 py-2.5 text-sm font-medium text-forest hover:bg-[#E6E8DC]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="rounded-xl bg-accent px-6 py-2.5 text-sm font-semibold text-forest hover:opacity-90 disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
