"use client";

import Image from "next/image";
import { useState } from "react";

interface ExpiryStatsCardProps {
  expiringCount?: number | null;
  onAddProducts?: () => void;
  onOpenExpiring?: (days: 30 | 60 | 90) => void;
}

const WINDOWS = [30, 60, 90] as const;

export default function ExpiryStatsCard({
  expiringCount = null,
  onAddProducts,
  onOpenExpiring,
}: ExpiryStatsCardProps) {
  const [days, setDays] = useState<30 | 60 | 90>(30);

  return (
    <div className="flex flex-col justify-between rounded-[24px] bg-[#FAF4EE] p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="inline-flex items-center rounded-full bg-[#F1ECE6] p-1">
          {WINDOWS.map((windowDays) => (
            <button
              key={windowDays}
              type="button"
              onClick={() => setDays(windowDays)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
                days === windowDays
                  ? "bg-[#DCE0D5] text-[#0B1D0B]"
                  : "text-[#0B1D0B]/60 hover:text-[#0B1D0B]"
              }`}
            >
              {windowDays} D
            </button>
          ))}
        </div>

        <div className="text-right">
          <p className="text-xs text-[#0B1D0B]/50">change a day</p>
          <p className="mt-0.5 text-sm font-semibold">View Products To Expire</p>
        </div>
      </div>

      <div className="mt-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs text-[#0B1D0B]/50">Expiring in {days} days</p>
          <p className="mt-1 text-4xl font-semibold tracking-tight tabular-nums">
            {expiringCount !== null ? expiringCount.toLocaleString() : "—"}
          </p>

          <button
            type="button"
            onClick={onAddProducts}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0B1D0B] px-5 py-2.5 text-xs font-medium text-[#FEF4EC] hover:opacity-90"
          >
            <Image src="/icons/plus-light.svg" alt="" width={14} height={14} />
            <span>Add Products</span>
          </button>
        </div>

        <button
          type="button"
          aria-label="View expiring products"
          onClick={() => onOpenExpiring?.(days)}
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#A7E68F] hover:scale-105"
        >
          <Image src="/icons/arrow-up-right.svg" alt="" width={22} height={22} />
        </button>
      </div>
    </div>
  );
}
