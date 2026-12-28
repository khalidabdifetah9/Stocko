"use client";

import { useState, type FormEvent } from "react";
import type { ProductRow } from "@/components/dashboard/home/types";

interface MarkSoldModalProps {
  product: ProductRow;
  onClose: () => void;
  onConfirm?: (productId: string, soldAmount: number) => Promise<void> | void;
}

export default function MarkSoldModal({
  product,
  onClose,
  onConfirm,
}: MarkSoldModalProps) {
  const [amount, setAmount] = useState("1");
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const soldQty = Number(amount);
    if (!soldQty || soldQty <= 0) return;

    setIsSaving(true);
    try {
      await onConfirm?.(product.id, soldQty);
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 font-dmsans">
      <div className="w-full max-w-sm rounded-[24px] bg-[#FAF4EE] p-6 text-forest shadow-xl">
        <h2 className="font-grotesk text-xl font-bold text-forest">
          Mark as Sold
        </h2>
        <p className="mt-1 text-xs text-forest/60">
          {product.name} · Current: {product.remaining}
        </p>

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="sold-amount"
              className="text-xs font-medium text-forest/70"
            >
              Quantity Sold
            </label>
            <input
              id="sold-amount"
              type="number"
              min={1}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              autoFocus
              className="rounded-xl bg-[#F2ECE6] px-4 py-2.5 text-sm text-forest outline-none focus:ring-2 focus:ring-[#A7E68F]"
            />
          </div>

          <div className="mt-1 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-[#F2ECE6] px-4 py-2.5 text-sm font-medium text-forest hover:bg-[#E6E8DC]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-forest hover:opacity-90 disabled:opacity-50"
            >
              {isSaving ? "Updating..." : "Confirm Sale"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
