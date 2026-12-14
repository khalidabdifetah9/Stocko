import React from "react";
import Image from "next/image";
import { WhoForArray } from "@/lib/whofor";

const WhoForContent = () => {
  return (
    <section className="relative">
      <div className="absolute inset-y-0 right-4 md:right-8 lg:right-15 hidden md:block w-px bg-line" />

      <div className="border-b border-line px-4 md:px-8 lg:px-15 pt-8 pb-8 lg:pt-12 lg:pb-10">
        <h2 className="font-grotesk leading-tight xl:leading-none text-4xl md:text-5xl xl:text-[64px]">
          For pharmacies, cosmetics <br className="hidden xl:block" /> shops and
          mini marts
        </h2>
        <p className="font-dmsans max-w-155 mt-6 text-[15px] leading-5 opacity-75">
          If you own two or three shops and sign off on your own software, this
          is built for how you already work. Twelve branches and a warehouse?
          You need more than this, and we would rather tell you now.
        </p>
      </div>

      <div className="px-4 md:px-8 lg:px-15 pt-10 pb-16 lg:pt-18 lg:pb-55">
        <div className="grid gap-10 md:grid-cols-3 md:gap-7">
          {WhoForArray.map((item) => (
            <div key={item.id}>
              <div className="relative aspect-[6/5]">
                <Image
                  src={item.img}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="font-dmsans text-[15px] leading-5 opacity-75 mt-1">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoForContent;
