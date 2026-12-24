import React from "react";
import AboutImages from "./AboutImages";
import { StatsArray } from "@/lib/about";


const columns = "lg:grid-cols-[1.1fr_1fr_1fr]";

const AboutHero = () => {
  return (
    <section className="px-4 md:px-8 lg:px-15">
      <div className="border-x border-line pt-10 lg:pt-15">
        <div className={`grid gap-4 ${columns} lg:h-142 border-y border-line`}>
          <div className="px-4 md:px-8 py-10 lg:pl-12 lg:pr-0 lg:pt-25 lg:pb-0">
            <h1 className="font-grotesk leading-[1.15] text-4xl md:text-5xl lg:text-4xl xl:text-5xl min-[1400px]:text-[64px]">
              Hello, We’re Stocko
            </h1>
            <p className="font-dmsans max-w-80 mt-6 text-lg md:text-xl tracking-wider leading-[1.3] opacity-75">
              You don’t have to worry about keeping track of your Stock because
              we’re here to help you with that
            </p>
          </div>

          <AboutImages />
        </div>

        <div className={`grid lg:gap-x-4 ${columns}`}>
          {StatsArray.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col justify-center px-4 md:px-8 py-10 lg:pl-12 lg:min-h-74 border-t border-line first:border-t-0 lg:border-t-0 lg:border-l lg:first:border-l-0"
            >
              <p className="font-grotesk leading-none text-5xl xl:text-[64px]">
                {stat.value}
                <span className="text-accent">{stat.suffix}</span>
              </p>
              <p className="font-dmsans text-[15px] opacity-75 mt-3">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
