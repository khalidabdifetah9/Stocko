"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductRow } from "./types";

interface ProductsTableSectionProps {
  products?: ProductRow[];
  onMarkSold?: (productId: string) => void;
}

export default function ProductsTableSection({
  products = [],
  onMarkSold,
}: ProductsTableSectionProps) {
  const [query, setQuery] = useState("");

  const rows = query.trim()
    ? products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    : products;

  return (
    <div className="flex flex-col space-y-5">
      <div className="mt-6 max-w-md">
        <div className="relative">
          <Image
            src="/dashboard/search.svg"
            alt=""
            width={16}
            height={16}
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="w-full rounded-full bg-[#ECEEE3] py-3.5 pr-4 pl-13 text-sm outline-none focus:ring-2 focus:ring-[#A7E68F]"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-[24px] bg-[#FAF4EE] p-5">
        <table className="w-full min-w-[580px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#0B1D0B]/10 text-xs font-medium text-[#0B1D0B]/55">
              <th className="pb-3 pl-2">Products</th>
              <th className="pb-3">Branch</th>
              <th className="pb-3">Remaining</th>
              <th className="pb-3">Count Down</th>
              <th className="pb-3">Est. Value (USD)</th>
              <th className="pb-3 pr-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#0B1D0B]/8">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-16 text-center text-sm text-[#0B1D0B]/45">
                  No products yet.
                </td>
              </tr>
            ) : (
              rows.map((item) => (
                <tr key={item.id} className="hover:bg-[#0B1D0B]/[0.02]">
                  <td className="py-3.5 pl-2">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-[11px] uppercase text-[#0B1D0B]/50">
                      {item.category}
                    </p>
                  </td>
                  <td className="py-3.5 text-[#0B1D0B]/80">{item.branch}</td>
                  <td className="py-3.5 tabular-nums">{item.remaining}</td>
                  <td
                    className={`py-3.5 font-medium tabular-nums ${
                      item.isUrgent ? "text-red-600" : "text-[#0B1D0B]/80"
                    }`}
                  >
                    {item.countdown}
                  </td>
                  <td className="py-3.5 tabular-nums">
                    USD {item.estimatedValueUsd.toLocaleString()}
                  </td>
                  <td className="py-3.5 pr-2 text-right">
                    <button
                      type="button"
                      onClick={() => onMarkSold?.(item.id)}
                      className="text-xs font-medium underline-offset-2 hover:underline"
                    >
                      Mark Sold
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
