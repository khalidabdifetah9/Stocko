import React from "react";
import { ComparisonColumns, ComparisonRows } from "@/lib/comparison";

const Check = () => (
  <svg
    viewBox="0 0 24 24"
    className="size-6 text-accent"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 12.5l5 5L20 6.5" />
  </svg>
);

const Cross = () => (
  <svg
    viewBox="0 0 24 24"
    className="size-6 text-red-700"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
  >
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

const ComparisonContent = () => {
  return (
    <section className="relative">
      <div className="absolute inset-y-0 right-4 md:right-8 lg:right-15 hidden md:block w-px bg-line" />

      <div className="border-b border-line px-4 md:px-8 lg:px-15 pt-12 pb-11 lg:pt-18 lg:pb-17">
        <h2 className="font-grotesk leading-[1.15] text-4xl md:text-5xl xl:text-[64px]">
          A full ERP, Excel, or Stocko
        </h2>
        <p className="font-dmsans max-w-150 mt-2 text-[15px] opacity-75">
          Excel will not message you on Monday morning, and it does not know
          which branch holds the batch. A full ERP does, at a cost and a
          learning curve your shop cannot carry. Stocko does the batch and
          expiry job properly, and nothing else: no accounts, no payroll, no
          supplier ordering.
        </p>
      </div>

      <div className="px-4 md:px-8 lg:px-15 pt-10 pb-16 lg:pt-19 lg:pb-60">
        <div className="lg:pl-25 lg:pr-19">
          <div className="grid grid-cols-3 pb-1.5">
            <p className="font-grotesk text-lg md:text-2xl flex items-center">
              What you’re comparing
            </p>
            {ComparisonColumns.map((column) => (
              <div key={column.title} className="border-l border-line">
                <h3 className="font-grotesk text-lg md:text-2xl text-center">
                  {column.title}
                </h3>
                <p className="font-dmsans text-xs md:text-sm opacity-75 text-center md:text-left md:pl-7">
                  {column.subtitle}
                </p>
              </div>
            ))}
          </div>

          {ComparisonRows.map((row) => (
            <div
              key={row.id}
              className="grid grid-cols-3 border-t border-line py-1.5"
            >
              <p className="font-grotesk text-base md:text-xl flex items-center pr-2">
                {row.label}
              </p>
              {row.values.map((value, index) => (
                <div
                  key={index}
                  className="border-l border-line min-h-11 px-2 flex items-center justify-center text-center font-dmsans text-xs md:text-[15px]"
                >
                  {typeof value === "string" ? (
                    <span className="opacity-75">{value}</span>
                  ) : value ? (
                    <Check />
                  ) : (
                    <Cross />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComparisonContent;
