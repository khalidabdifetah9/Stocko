import HeroContent from "@/components/home/hero/hero";
import HowItWorksContent from "@/components/home/howItWork";
import ComparisonContent from "@/components/home/comparison";
import WhoForContent from "@/components/home/whoItFor";
import WhatAppDoesContent from "@/components/home/whatAppDoes";
import PricingContent from "@/components/home/pricing";
export default function Home() {
  return (
    <section className="">
      <div>
        <div
          className="pointer-events-none absolute top-0 bottom-0 left-15 w-px bg-line"
          aria-hidden="true"
        />
        <HeroContent />
        <HowItWorksContent />
        <ComparisonContent />
        <WhoForContent />
        <WhatAppDoesContent />
        <PricingContent />
      </div>
    </section>
  );
}
