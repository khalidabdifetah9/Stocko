"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ProductRow } from "@/components/dashboard/home/types";
import EditProductModal from "./EditProductModal";
import MarkSoldModal from "./MarkSoldModal";

interface ProductsTableClientProps {
  userName?: string;
  userAvatarUrl?: string;
  products?: ProductRow[];
  categories?: string[];
  branches?: string[];
  onEditSave?: (updated: ProductRow) => Promise<void> | void;
  onMarkSoldConfirm?: (productId: string, soldAmount: number) => Promise<void> | void;
}

export default function ProductsTableClient({
  userName = "",
  userAvatarUrl,
  products = [],
  categories = [],
  branches = [],
  onEditSave,
  onMarkSoldConfirm,
}: ProductsTableClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [editingProduct, setEditingProduct] = useState<ProductRow | null>(null);
  const [sellingProduct, setSellingProduct] = useState<ProductRow | null>(null);

  const filteredProducts = products.filter((item) => {
    const matchesSearch = searchQuery.trim()
      ? item.name.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    const matchesCategory = selectedCategory
      ? item.category.toLowerCase() === selectedCategory.toLowerCase()
      : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex-1 p-15 font-dmsans text-forest">
      {/* Top Bar: Products Title (left) + Notifications / Profile (right) */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-grotesk text-4xl font-bold tracking-tight text-forest">
          Products
        </h1>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Notifications"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E6E8DC] hover:bg-[#ECEEE3]"
          >
            <Image
              src="/dashboard/bell.svg"
              alt="Notifications"
              width={18}
              height={18}
            />
          </button>

          <button
            type="button"
            className="flex items-center gap-2.5 rounded-full bg-[#E6E8DC] py-1.5 pr-4 pl-1 text-sm font-medium"
          >
            {userAvatarUrl ? (
              <Image
                src={userAvatarUrl}
                alt={userName || "User avatar"}
                width={32}
                height={32}
                className="h-9 w-9 rounded-full object-cover"
              />
            ) : (
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1D0B]/10 text-xs font-semibold">
                {userName ? userName.charAt(0).toUpperCase() : "—"}
              </span>
            )}
            <span>{userName || "Account"}</span>
            <Image
              src="/dashboard/arrow-down.svg"
              alt=""
              width={14}
              height={14}
            />
          </button>
        </div>
      </header>

      {/* Toolbar: Search (left) + Category Dropdown & Add Product Button (right) */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <div className="relative w-full max-w-md">
          <Image
            src="/dashboard/search.svg"
            alt=""
            width={16}
            height={16}
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-full bg-[#ECEEE3] py-3.5 pr-4 pl-12 text-sm text-forest placeholder:text-forest/45 outline-none focus:ring-2 focus:ring-[#A7E68F]"
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="appearance-none rounded-lg bg-[#ECEEE3] py-3 pr-9 pl-4 text-sm font-medium text-forest outline-none hover:bg-[#E6E8DC]"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <Image
              src="/dashboard/arrow-down.svg"
              alt=""
              width={14}
              height={14}
              className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
            />
          </div>

          <Link
            href="/dashboard/add-products"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-forest transition-opacity hover:opacity-90"
          >
            <Image src="/dashboard/plus.svg" alt="" width={14} height={14} />
            <span>Add Product</span>
          </Link>
        </div>
      </div>

      {/* Table Container */}
      <div className="mt-5 overflow-x-auto rounded-2xl bg-[#FAF4EE] p-5">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#0B1D0B]/10 text-xs font-medium text-forest/55">
              <th className="pb-3.5 pl-2">Products</th>
              <th className="pb-3.5">Branch</th>
              <th className="pb-3.5">Remaining</th>
              <th className="pb-3.5">Count Down</th>
              <th className="pb-3.5">Est. Value (USD)</th>
              <th className="pb-3.5 pr-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#0B1D0B]/8">
            {filteredProducts.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="py-16 text-center text-sm text-forest/45"
                >
                  No products found.
                </td>
              </tr>
            ) : (
              filteredProducts.map((item) => (
                <tr key={item.id} className="hover:bg-[#0B1D0B]/[0.02]">
                  <td className="py-4 pl-2">
                    <p className="font-semibold text-forest">{item.name}</p>
                    <p className="text-[11px] uppercase text-forest/50">
                      {item.category}
                    </p>
                  </td>
                  <td className="py-4 text-forest/80">{item.branch}</td>
                  <td className="py-4 tabular-nums text-forest">
                    {item.remaining}
                  </td>
                  <td
                    className={`py-4 font-medium tabular-nums ${
                      item.isUrgent ? "text-red-600" : "text-forest/80"
                    }`}
                  >
                    {item.countdown}
                  </td>
                  <td className="py-4 tabular-nums text-forest">
                    USD {item.estimatedValueUsd.toLocaleString()}
                  </td>
                  <td className="relative py-4 pr-2 text-right">
                    <button
                      type="button"
                      aria-label="Product actions"
                      onClick={() =>
                        setOpenMenuId(openMenuId === item.id ? null : item.id)
                      }
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F2ECE6]"
                    >
                      <span className="text-base leading-none tracking-widest text-forest">
                        •••
                      </span>
                    </button>

                    {openMenuId === item.id && (
                      <div className="absolute right-2 z-20 mt-1 w-36 rounded-xl bg-[#FAF4EE] p-1.5 text-left shadow-lg ring-1 ring-[#0B1D0B]/10">
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenuId(null);
                            setEditingProduct(item);
                          }}
                          className="w-full rounded-lg px-3 py-2 text-xs font-medium text-forest hover:bg-[#F2ECE6]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenuId(null);
                            setSellingProduct(item);
                          }}
                          className="w-full rounded-lg px-3 py-2 text-xs font-medium text-forest hover:bg-accent/40"
                        >
                          Mark as Sold
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pop-up Modals */}
      {editingProduct && (
        <EditProductModal
          product={editingProduct}
          branches={branches}
          categories={categories}
          onClose={() => setEditingProduct(null)}
          onSave={onEditSave}
        />
      )}

      {sellingProduct && (
        <MarkSoldModal
          product={sellingProduct}
          onClose={() => setSellingProduct(null)}
          onConfirm={onMarkSoldConfirm}
        />
      )}
    </div>
  );
}
