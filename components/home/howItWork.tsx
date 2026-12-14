import React from "react";
import Image from "next/image";
import { StepsArray } from "@/lib/howitworks";

// Shared by the heading, the steps and the center line, so they always line up
const columns =
  "grid gap-y-10 md:gap-y-0 md:grid-cols-3 md:gap-x-10 lg:gap-x-20 px-4 md:px-8 lg:px-15";

const HowItWorksContent = () => {
  return (
    <section id="how-it-works" className="relative">
      {/* Full-height vertical line, sitting on the right edge of column 2 */}
      <div className={`${columns} absolute inset-0 pointer-events-none`}>
        <div className="col-start-2 hidden md:block border-r border-line" />
      </div>

      {/* Heading, with the full-width horizontal line under it */}
      <div className={`${columns} border-b border-line pt-12 pb-11 lg:pt-25`}>
        <div className="md:col-span-2">
          <h2 className="font-grotesk leading-[1.15] text-4xl md:text-5xl xl:text-[64px]">
            Three steps, and only <br className="hidden xl:block" /> the first
            one is real work
          </h2>
          <p className="font-dmsans max-w-130 mt-3 text-[15px] opacity-75">
            There is nothing to install and no server to rent. If your staff can
            use the barcode scanner at the till, they can do this on the phone
            they already carry.
          </p>
        </div>
      </div>

      {/* Steps */}
      <div className={`${columns} pt-12 pb-16 lg:pt-26 lg:pb-90`}>
        {StepsArray.map((step) => (
          <div
            key={step.id}
            className="py-2 pr-4 border-line md:first:border-r md:last:border-r"
          >
            <div className="flex items-center justify-between">
              <div className="relative h-12 w-17">
                <Image
                  src={step.icon}
                  alt=""
                  fill
                  className="object-contain object-left"
                />
              </div>
              <span className="font-grotesk font-bold">{step.id}</span>
            </div>
            <h3 className="font-grotesk font-bold text-lg mt-4">
              {step.title}
            </h3>
            <p className="font-dmsans text-[15px] opacity-75 mt-1.5">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorksContent;