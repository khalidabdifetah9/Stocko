import React from "react";
import Link from "next/link";
import Image from "next/image";
import { GridArray } from "@/lib/herogird";
import HeroAnimation from "./HeroAnimation";

const HeroContent = () => {
  return (
    <section className="flex mt-8 md:mt-15 px-4 md:px-8 lg:px-15 w-full flex-col">
      <div className="flex w-full flex-col lg:flex-row border-b border-t border-line px-4 md:px-8 lg:pr-0 lg:pl-15">
        <div className="w-full lg:w-1/2 py-5">
          <h1 className="font-grotesk leading-[1.1] lg:leading-23 mb-2 text-[40px] md:text-[52px] lg:text-[64px]">
            Nothing <br className="hidden lg:block" /> expires on your{" "}
            <br className="hidden lg:block" /> shelf without you knowing
          </h1>
          <p className="font-dmsans max-w-120 text-4 opacity-75">
            Staff scan or log each delivery once. Every Monday, Stocko tells you
            what expires in 30, 60 and 90 days, branch by branch, on Telegram.
            When a fast mover runs low you hear about it the same day, not when
            a customer asks for it.
          </p>
          <div className="flex flex-wrap gap-4 md:gap-10 my-5">
            <Link
              href={""}
              className="bg-[#FEF4EC] text-forest font-dmsans text-4 py-3 px-5"
            >
              Start a free branch trial
            </Link>
            <Link
              href={""}
              className="border border-accent font-dmsans text-4 px-5 py-3"
            >
              Book a Demo
            </Link>
          </div>
        </div>
        <div className="w-full lg:w-1/2 grid grid-cols-2 border-t lg:border-t-0 lg:border-l border-line">
          {GridArray.map((grid) => (
            <div
              className="aspect-square flex items-center justify-center lg:aspect-auto border-r border-b border-line"
              key={grid.id}
            >
              {grid.hasimg && grid.img && (
                <div className="relative w-full h-full">
                  <Image
                    src={grid.img}
                    fill
                    sizes="(min-width:770px),10vw,100vw"
                    alt={`Grid Image ${grid.id}`}
                    className="object-contain"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <HeroAnimation />
    </section>
  );
};

export default HeroContent;
