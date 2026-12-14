import React from "react";
import Image from "next/image";
import Link from "next/link";
import { WhatAppDoesArray, type Feature } from "@/lib/whatappdoes";

const row =
  "grid gap-y-10 py-10 lg:py-0 md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr] px-4 md:px-8 lg:px-15";

const FeatureCard = ({ feature }: { feature: Feature }) => (
  <div className={`lg:pl-7 lg:pr-6 ${feature.offset}`}>
    <div className="flex items-center justify-between">
      <div className="relative h-12 w-17">
        <Image
          src={feature.icon}
          alt=""
          fill
          className="object-contain object-left"
        />
      </div>
      <span className="font-grotesk font-bold">{feature.id}</span>
    </div>
    <h3 className="font-grotesk font-bold text-lg mt-4">{feature.title}</h3>
    <p className="font-dmsans text-[15px] leading-5 opacity-75 mt-1.5">
      {feature.description}
    </p>
  </div>
);

const WhatAppDoesContent = () => {
  return (
    <section className="relative">
      <div className="pointer-events-none absolute inset-0 hidden lg:grid grid-cols-[1.1fr_1fr_1fr] px-15">
        <div className="col-start-2 border-r border-line" />
        <div className="col-start-3 border-r border-line" />
      </div>

      <div className={`${row} border-b border-line lg:min-h-113`}>
        <h2 className="font-grotesk leading-[1.15] text-4xl md:text-5xl xl:text-[64px] md:col-span-2 lg:col-span-1 lg:pt-18">
          The plans that work for each branch.
        </h2>
        {WhatAppDoesArray.slice(0, 2).map((feature) => (
          <FeatureCard key={feature.id} feature={feature} />
        ))}
      </div>

      <div className={`${row} lg:min-h-142`}>
        {WhatAppDoesArray.slice(2).map((feature) => (
          <FeatureCard key={feature.id} feature={feature} />
        ))}

        <div className="order-last lg:order-first md:col-span-2 lg:col-span-1 flex flex-col gap-6 xl:flex-row xl:gap-7 lg:pt-50">
          <p className="font-dmsans text-[15px] leading-5 opacity-75 xl:flex-1 xl:max-w-56">
            All four come with every plan. Only the number of branches and the
            SMS credits change as you go up.
          </p>
          <div className="w-51">
            <h3 className="font-grotesk font-bold text-xl leading-7">
              Have a look at the core features
            </h3>
            <Link
              href="/features"
              className="mt-4 flex h-11 items-center justify-center bg-accent text-forest font-dmsans font-bold text-[15px] tracking-wider"
            >
              See Features
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatAppDoesContent;
