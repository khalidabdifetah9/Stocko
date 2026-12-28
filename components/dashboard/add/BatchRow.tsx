"use client";

export interface BatchEntry {
  id: string;
  quantity: string;
  expiryDate: string;
}

interface BatchRowProps {
  index: number;
  batch: BatchEntry;
  canRemove: boolean;
  onChange: (id: string, field: "quantity" | "expiryDate", value: string) => void;
  onRemove: (id: string) => void;
}

const QUICK_OFFSETS = [
  { label: "+6M", months: 6 },
  { label: "+1Y", months: 12 },
  { label: "+2Y", months: 24 },
];

function addMonthsToToday(months: number): string {
  const date = new Date();
  date.setMonth(date.getMonth() + months);
  return date.toISOString().split("T")[0];
}

export default function BatchRow({
  index,
  batch,
  canRemove,
  onChange,
  onRemove,
}: BatchRowProps) {
  return (
    <div className="rounded-2xl bg-[#F2ECE6] p-4 font-dmsans">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-semibold tracking-wide text-forest/60 uppercase">
          Batch {index + 1}
        </span>

        {canRemove && (
          <button
            type="button"
            onClick={() => onRemove(batch.id)}
            className="text-xs font-medium text-red-600 hover:underline"
          >
            Remove
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Stock Amount */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`qty-${batch.id}`}
            className="text-xs font-medium text-forest/70"
          >
            Stock Amount (Packs / Units)
          </label>
          <input
            id={`qty-${batch.id}`}
            type="number"
            min={1}
            placeholder="e.g. 30"
            value={batch.quantity}
            onChange={(e) => onChange(batch.id, "quantity", e.target.value)}
            required
            className="w-full rounded-lg bg-[#FAF4EE] px-4 py-3.5 text-sm text-forest placeholder:text-forest/35 outline-none focus:ring-2 focus:ring-[#A7E68F]"
          />
        </div>

        {/* Expiry Date */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor={`exp-${batch.id}`}
              className="text-xs font-medium text-forest/70"
            >
              Expiry Date
            </label>
            <div className="flex items-center gap-1">
              {QUICK_OFFSETS.map(({ label, months }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() =>
                    onChange(batch.id, "expiryDate", addMonthsToToday(months))
                  }
                  className="rounded-md bg-[#FAF4EE] px-2 py-0.5 text-[10px] font-medium text-forest/70 transition-colors hover:bg-accent hover:text-forest"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <input
            id={`exp-${batch.id}`}
            type="date"
            value={batch.expiryDate}
            onChange={(e) => onChange(batch.id, "expiryDate", e.target.value)}
            required
            className="w-full rounded-lg bg-[#FAF4EE] px-4 py-3.5 text-sm text-forest outline-none focus:ring-2 focus:ring-[#A7E68F]"
          />
        </div>
      </div>
    </div>
  );
}
