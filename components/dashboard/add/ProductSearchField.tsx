"use client";

import { useState } from "react";

interface ProductSearchFieldProps {
  products: string[];
  value: string;
  onChange: (productName: string) => void;
}

export default function ProductSearchField({
  products,
  value,
  onChange,
}: ProductSearchFieldProps) {
  const [query, setQuery] = useState(value);
  const [isOpen, setIsOpen] = useState(false);

  const filtered = products.filter((name) =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  const exactMatch = products.some(
    (name) => name.toLowerCase() === query.trim().toLowerCase()
  );

  const handleSelect = (name: string) => {
    setQuery(name);
    onChange(name);
    setIsOpen(false);
  };

  return (
    <div className="relative flex flex-col gap-1.5 font-dmsans">
      <label
        htmlFor="product-search"
        className="text-xs font-medium text-forest/70"
      >
        Product
      </label>

      <input
        id="product-search"
        type="text"
        value={query}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setTimeout(() => setIsOpen(false), 150)}
        onChange={(e) => {
          setQuery(e.target.value);
          onChange(e.target.value);
          setIsOpen(true);
        }}
        placeholder="Search or type a product name..."
        required
        className="w-150 rounded-xl bg-[#F2ECE6] px-4 py-3.5 text-sm text-forest placeholder:text-forest/40 outline-none focus:ring-2 focus:ring-[#A7E68F]"
      />

      {isOpen && (query.trim().length > 0 || filtered.length > 0) && (
        <ul className="absolute top-full z-20 mt-1.5 max-h-52 w-full overflow-y-auto rounded-2xl bg-[#FAF4EE] p-1.5 shadow-lg ring-1 ring-[#0B1D0B]/10">
          {filtered.map((item) => (
            <li key={item}>
              <button
                type="button"
                onMouseDown={() => handleSelect(item)}
                className="w-full rounded-xl px-3.5 py-2 text-left text-sm text-forest hover:bg-[#F2ECE6]"
              >
                {item}
              </button>
            </li>
          ))}

          {query.trim().length > 0 && !exactMatch && (
            <li>
              <button
                type="button"
                onMouseDown={() => handleSelect(query.trim())}
                className="w-full rounded-xl px-3.5 py-2 text-left text-sm font-medium text-forest hover:bg-accent/40"
              >
                + Add &ldquo;{query.trim()}&rdquo; as new product
              </button>
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
