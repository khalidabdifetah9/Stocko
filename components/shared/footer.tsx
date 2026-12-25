"use client";

import React from "react";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { FooterLinks } from "@/lib/footer";
import FooterShelf from "./FooterShelf";

const ctaLink =
  "border-b-4 border-forest px-1 pb-1.5 font-dmsans font-medium text-base uppercase";

const FooterContent = () => {
  return (
    <MotionConfig reducedMotion="user">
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
          <FooterShelf />

          <div className="flex flex-col py-10 xl:pt-9 xl:pb-9 xl:pl-[15%]">
            <div className="flex gap-12 md:gap-24">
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

            <p className="mt-10 flex items-center gap-3 font-dmsans text-[15px] xl:mt-auto">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping bg-accent opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2.5 bg-accent" />
              </span>
              <span className="opacity-75">
                Watching every batch, every day
              </span>
            </p>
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

          <motion.p
            className="absolute left-4 md:left-8 xl:left-[49%] -bottom-[0.2em] font-grotesk font-bold leading-none whitespace-nowrap text-[28vw] xl:text-[17vw]"
            initial={{ y: "30%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: "easeOut" }}
          >
            Stocko
          </motion.p>
        </div>
      </footer>
    </MotionConfig>
  );
};

export default FooterContent;
