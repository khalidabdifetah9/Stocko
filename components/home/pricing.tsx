import React from "react";
import Link from "next/link";
import { PricingArray } from "@/lib/pricing";

const shapes = [
  "M3 3h18v18H3z",
  "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z",
  "M12 3l9 18H3z",
];

const Shapes = ({ count }: { count: number }) => (
  <div className="flex w-fit gap-3 border border-line p-3">
    {shapes.slice(0, count).map((path) => (
      <svg
        key={path}
        viewBox="0 0 24 24"
        className="size-6 text-accent"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d={path} />
      </svg>
    ))}
  </div>
);

const Check = () => (
  <svg
    viewBox="0 0 24 24"
    className="size-4 shrink-0 mt-0.5 text-accent"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 12.5l5 5L20 6.5" />
  </svg>
);

const PricingContent = () => {
  return (
    <section id="pricing" className="relative">
      <div className="absolute inset-y-0 right-4 md:right-8 lg:right-15 w-px bg-line" />

      <div className="border-b border-line px-4 md:px-8 lg:px-15 pt-8 pb-8 lg:pt-12 lg:pb-10">
        <h2 className="font-grotesk leading-[1.15] text-4xl md:text-5xl xl:text-[64px]">
          One price per branch
        </h2>
        <p className="font-dmsans max-w-155 mt-6 text-[15px] leading-5 opacity-75">
          Monthly, per branch, with no setup fee and no consultant. The free
          trial runs on one branch for as long as you need to see whether your
          staff will actually use it.
        </p>
      </div>

      <div className="px-4 md:px-8 lg:px-15 pt-10 pb-16 lg:pt-18 lg:pb-30">
        <div className="grid lg:grid-cols-3 border-y border-l border-line divide-y lg:divide-y-0 lg:divide-x divide-line">
          {PricingArray.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-col ${plan.featured ? "bg-accent/5" : ""}`}
            >
              <div className={`h-1.5 ${plan.featured ? "bg-accent" : ""}`} />

              <div className="flex flex-1 flex-col p-6 xl:p-8">
                <Shapes count={plan.shapes} />

                <div className="mt-6 flex items-center gap-3">
                  <h3 className="font-grotesk font-bold text-xl">
                    {plan.name}
                  </h3>
                  <span
                    className={`border px-2 py-0.5 font-dmsans text-xs ${
                      plan.featured
                        ? "border-accent bg-accent text-forest"
                        : "border-line"
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>
                <p className="font-dmsans text-[15px] leading-5 opacity-75 mt-2">
                  {plan.description}
                </p>

                <p className="mt-6 flex items-baseline gap-1">
                  <span className="font-grotesk text-4xl xl:text-5xl">
                    {plan.price}
                  </span>
                  <span className="font-dmsans opacity-75">/month</span>
                </p>
                <p className="font-dmsans text-sm opacity-75 mt-2">
                  {plan.note}
                </p>

                <div className="mt-6 border-t border-line pt-6">
                  <p className="font-dmsans text-[15px]">{plan.includes}</p>
                  <ul className="mt-4 flex flex-col gap-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-3">
                        <Check />
                        <span className="font-dmsans text-[15px] leading-5 opacity-75">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-8">
                  <Link
                    href={plan.href}
                    className={`flex h-11 items-center justify-center border border-accent font-dmsans font-bold text-[15px] tracking-wider transition-colors ${
                      plan.featured
                        ? "bg-accent text-forest"
                        : "hover:bg-accent hover:text-forest"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingContent;
