// components/PricingComparisonTable.tsx

type CellValue = boolean | "Limited" | string;

interface ComparisonRow {
  feature: string;
  starter: CellValue;
  growth: CellValue;
  chain: CellValue;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: "Branches included",
    starter: "1 branch",
    growth: "2–3 branches",
    chain: "4+ branches",
  },
  {
    feature: "Unlimited products & FEFO batches",
    starter: true,
    growth: true,
    chain: true,
  },
  {
    feature: "Dropdown + AI product lookup",
    starter: true,
    growth: true,
    chain: true,
  },
  {
    feature: "30 / 60 / 90-day expiry warnings",
    starter: true,
    growth: true,
    chain: true,
  },
  {
    feature: "Email expiry digests",
    starter: true,
    growth: true,
    chain: true,
  },
  {
    feature: "Monthly SMS alert credits",
    starter: "30 / mo",
    growth: "100 / mo",
    chain: "250 / mo",
  },
  {
    feature: "Cross-branch stock transfers",
    starter: "Limited",
    growth: true,
    chain: true,
  },
  {
    feature: "Staff log/sell-only permissions",
    starter: false,
    growth: true,
    chain: true,
  },
  {
    feature: "Branch-by-branch ageing comparison",
    starter: "Limited",
    growth: "Limited",
    chain: true,
  },
  {
    feature: "Shop-by-shop stock valuation",
    starter: false,
    growth: "Limited",
    chain: true,
  },
  {
    feature: "Excel / CSV export anytime",
    starter: true,
    growth: true,
    chain: true,
  },
];

function CellContent({ value }: { value: CellValue }) {
  if (value === true) {
    return (
      <span
        aria-label="Included"
        className="inline-flex h-5 w-5 items-center justify-center text-lg font-semibold text-accent"
      >
        ✓
      </span>
    );
  }

  if (value === false) {
    return <span className="text-[#FEF4EC]/35">—</span>;
  }

  if (value === "Limited") {
    return (
      <span className="inline-block text-sm text-[#FEF4EC]/75">
        Limited
      </span>
    );
  }

  return (
    <span className="text-xs font-medium text-[#FEF4EC] sm:text-lg">
      {value}
    </span>
  );
}

export default function PricingComparisonTable() {
  return (
    <section
      aria-labelledby="plan-comparison-heading"
      className="w-full px-15 py-16"
    >
      <div>
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="plan-comparison-heading"
              className="mt-1 text-4xl font-grotesk tracking-tight"
            >
              
            </h2>
          </div>
          <p className="text-lg text-[#FEF4EC]/80 font-dmsans">
            All plans use email &amp; SMS alerts with no setup fee.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#FEF4EC]/15 bg-[#0B1D0B]">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#FEF4EC]/15 bg-[#FEF4EC]/[0.04]">
                <th
                  scope="col"
                  className="w-2/5 px-5 py-4 text-xl font-grotesk text-[#FEF4EC]/80"
                >
                  Feature
                </th>
                <th
                  scope="col"
                  className="w-1/5 px-4 py-4 text-center text-xl font-grotesk font-semibold text-[#FEF4EC]"
                >
                  Starter
                  <span className="mt-0.5 block font-grotesk text-xs font-normal text-[#FEF4EC]/60">
                    $9 / branch
                  </span>
                </th>
                <th
                  scope="col"
                  className="w-1/5 font-grotesk border-x border-accent/30 bg-accent/[0.06] px-4 py-4 text-center text-xl font-semibold text-accent"
                >
                  Growth
                  <span className="mt-0.5 block font-grotesk text-xs font-normal text-[#A7E68F]/80">
                    $7 / branch
                  </span>
                </th>
                <th
                  scope="col"
                  className="w-1/5 px-4 py-4 text-center text-xl font-grotesk font-semibold text-[#FEF4EC]"
                >
                  Chain
                  <span className="mt-0.5 block font-grotesk text-xs font-normal text-[#FEF4EC]/60">
                    $5 / branch
                  </span>
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#FEF4EC]/10 font-dmsans text-lg">
              {COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.feature}
                  className="transition-colors hover:bg-[#FEF4EC]/[0.03]"
                >
                  <th
                    scope="row"
                    className="px-5 py-4 font-normal text-[#FEF4EC]/90"
                  >
                    {row.feature}
                  </th>
                  <td className="px-4 py-4 text-center">
                    <CellContent value={row.starter} />
                  </td>
                  <td className="border-x border-[#A7E68F]/20 bg-[#A7E68F]/[0.03] px-4 py-4 text-center">
                    <CellContent value={row.growth} />
                  </td>
                  <td className="px-4 text-lg py-4 text-center">
                    <CellContent value={row.chain} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
