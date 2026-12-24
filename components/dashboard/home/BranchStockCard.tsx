import Image from "next/image";

interface BranchStockCardProps {
  totalProductsCount?: number | null;
  lowStockCount?: number | null;
  expiredCount?: number | null;
}

export default function BranchStockCard({
  totalProductsCount = null,
  lowStockCount = null,
  expiredCount = null,
}: BranchStockCardProps) {
  return (
    <div className="flex flex-col justify-between rounded-[24px] bg-[#FAF4EE] p-6">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full bg-[#0B1D0B] px-4 py-2 text-xs font-medium text-[#FEF4EC] hover:opacity-90"
        >
          <Image src="/icons/plus-light.svg" alt="" width={14} height={14} />
          <span>Update Products</span>
        </button>

        <button
          type="button"
          aria-label="More options"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1D0B] hover:opacity-90"
        >
          <Image src="/icons/more-dots.svg" alt="" width={18} height={18} />
        </button>
      </div>

      <div className="mt-5">
        <p className="text-xs text-[#0B1D0B]/55">Products at the selected branch</p>
        <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">
          {totalProductsCount !== null ? totalProductsCount.toLocaleString() : "—"}
        </p>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3.5">
        <div className="rounded-2xl bg-[#F2ECE6] p-4">
          <div className="flex items-center justify-between text-xs text-[#0B1D0B]/60">
            <span>Low Stock</span>
            <Image src="/icons/low-stock.svg" alt="" width={16} height={16} />
          </div>
          <p className="mt-2 text-2xl font-semibold tabular-nums">
            {lowStockCount !== null ? lowStockCount.toLocaleString() : "—"}
          </p>
        </div>

        <div className="rounded-2xl bg-[#F2ECE6] p-4">
          <div className="flex items-center justify-between text-xs text-[#0B1D0B]/60">
            <span>Expired</span>
            <Image src="/icons/expired.svg" alt="" width={16} height={16} />
          </div>
          <p className="mt-2 text-2xl font-semibold tabular-nums">
            {expiredCount !== null ? expiredCount.toLocaleString() : "—"}
          </p>
        </div>
      </div>
    </div>
  );
}
