import React from "react";
import Link from "next/link";
import { FooterLinks } from "@/lib/footer";

const ctaLink =
  "border-b-4 border-forest px-1 pb-1.5 font-dmsans font-medium text-base uppercase";

const FooterContent = () => {
  return (
    <footer>
      <div className="bg-accent text-forest px-4 md:px-8 lg:px-15 pt-10 pb-8 lg:pt-17 lg:pb-0">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:gap-13">
          <h2 className="font-grotesk font-bold leading-[1.15] max-w-[11em] text-4xl md:text-5xl xl:text-[64px]">
            Start with one branch <br /> Keep the data if you leave.
          </h2>
          <div className="flex flex-wrap gap-5">
            <Link href="/contact" className={ctaLink}>
              Get in touch
            </Link>
            <Link href="/signup" className={ctaLink}>
              Start free trial
            </Link>
          </div>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row px-4 md:px-8 lg:px-15">
        <div className="hidden xl:grid xl:w-[53%] shrink-0 grid-cols-2 border-t border-line">
          {[0, 1, 2, 3].map((cell) => (
            <div
              key={cell}
              className={`h-61 border-l border-line ${cell < 2 ? "border-b" : ""}`}
            />
          ))}
        </div>

        <div className="flex gap-12 md:gap-24 py-10 xl:pt-9 xl:pb-0 xl:pl-[15%]">
          {FooterLinks.map((column) => (
            <div key={column.title}>
              <h3 className="font-grotesk font-bold text-lg text-accent">
                {column.title}
              </h3>
              <ul className="mt-2 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-dmsans text-[15px] leading-5 opacity-75 hover:opacity-100"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="relative h-[34vw] xl:h-[17vw] overflow-hidden border-t border-line">
        <div className="absolute inset-0 hidden xl:block px-15">
          <div className="grid h-full w-[53%] grid-cols-2">
            <div className="border-l border-line" />
            <div className="border-l border-line" />
          </div>
        </div>

        <p className="absolute left-4 top-4 md:left-8 xl:left-16 xl:top-auto xl:bottom-1 font-dmsans text-sm opacity-75">
          © 2026 Stocko. All rights reserved.
        </p>

        <p className="absolute left-4 md:left-8 xl:left-[49%] -bottom-[0.2em] font-grotesk font-bold leading-none whitespace-nowrap text-[28vw] xl:text-[17vw]">
          Stocko
        </p>
      </div>
    </footer>
  );
};

export default FooterContent;
