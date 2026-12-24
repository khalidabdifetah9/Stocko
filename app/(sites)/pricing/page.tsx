import React from "react";
import PricingContent from "@/components/home/pricing";
import PricingComparisonTable from "@/components/pricing/PricingComparisonTable";
const Pricing = () => {
  return (
    <div className="lg:pt-30 pt-15">
      <PricingContent />
      <PricingComparisonTable />
    </div>
  );
};

export default Pricing;
