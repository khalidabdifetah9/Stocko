import OverviewHeader from "./OverviewHeader";
import ExpiryStatsCard from "./ExpiryStatsCard";
import BranchStockCard from "./BranchStockCard";
import ProductsTableSection from "./ProductsTableSection";
import UpgradeCard from "./UpgradeCard";
import type { DashboardOverviewData } from "./types";

export default function StoreOverview({ data }: { data: DashboardOverviewData }) {
  return (
    <div className="min-h-full font-dmsans w-full overflow-scroll p-6 text-[#0B1D0B] lg:px-15 lg:py-5">
      <OverviewHeader
        userName={data.userName}
        userAvatarUrl={data.userAvatarUrl}
        branches={data.branches}
        selectedBranch={data.selectedBranch}
      />

      <h1 className="mt-5 mb-3 font-grotesk text-4xl font-bold tracking-tight">
        Store Overview
      </h1>

      <section className="grid grid-cols-1 gap-15 lg:grid-cols-[1.25fr_1fr]">
        <ExpiryStatsCard expiringCount={data.expiringCount} />
        <BranchStockCard
          totalProductsCount={data.totalProductsCount}
          lowStockCount={data.lowStockCount}
          expiredCount={data.expiredCount}
        />
      </section>

      <section className="mt-2 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_290px]">
        <ProductsTableSection products={data.products} />
        <UpgradeCard />
      </section>
    </div>
  );
}
