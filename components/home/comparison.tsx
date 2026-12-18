"use client";

import React from "react";
import { MotionConfig, motion, type Variants } from "framer-motion";
import { ComparisonColumns, ComparisonRows } from "@/lib/comparison";

// Everything starts once part of it is on screen, and only plays once
const viewport = { once: true, amount: 0.3 } as const;

// The big lines are drawn slowly, like ruling a ledger
const draw = { duration: 1.4, ease: "easeInOut" } as const;

const fade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

// A row's top line is ruled from left to right
const rule: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.9, ease: "easeInOut" } },
};

// A check or cross is drawn like a pen mark.
// The opacity keeps the round line-cap from showing as a dot before drawing starts.
const mark: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { delay: 0.25, duration: 0.6, ease: "easeInOut" },
      opacity: { delay: 0.25, duration: 0.05 },
    },
  },
};

// The table plays row by row, and inside each row from left to right
const tableMotion: Variants = {
  hidden: {},
  show: { transition: { delayChildren: 0.5, staggerChildren: 0.2 } },
};

const rowMotion: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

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
    <motion.path d="M4 12.5l5 5L20 6.5" variants={mark} />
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
    <motion.path d="M6 6l12 12M18 6L6 18" variants={mark} />
  </svg>
);

const ComparisonContent = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative">
        {/* Vertical line on the right edge, drawn from top to bottom */}
        <motion.div
          className="absolute inset-y-0 right-4 md:right-8 lg:right-15 hidden md:block w-px bg-line"
          style={{ originY: 0 }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={viewport}
          transition={draw}
        />

        {/* Heading and paragraph come into focus */}
        <div className="px-4 md:px-8 lg:px-15 pt-12 pb-11 lg:pt-18 lg:pb-17">
          <motion.div
            initial={{ opacity: 0, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={viewport}
            transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          >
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
          </motion.div>
        </div>

        {/* Line under the heading, drawn from left to right */}
        <motion.div
          className="h-px bg-line"
          style={{ originX: 0 }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={viewport}
          transition={draw}
        />

        <div className="px-4 md:px-8 lg:px-15 pt-10 pb-16 lg:pt-19 lg:pb-60">
          {/* The table sits 100px from the left and 76px from the right in Figma */}
          <div className="lg:pl-25 lg:pr-19">
            <motion.div
              variants={tableMotion}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
            >
              {/* Header row */}
              <motion.div variants={fade} className="grid grid-cols-3 pb-1.5">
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
              </motion.div>

              {/* Body rows */}
              {ComparisonRows.map((item) => (
                <motion.div
                  key={item.id}
                  variants={rowMotion}
                  className="relative grid grid-cols-3 border-t border-transparent py-1.5"
                >
                  {/* The row's line, drawn in place of a border */}
                  <motion.div
                    variants={rule}
                    className="absolute inset-x-0 -top-px h-px origin-left bg-line"
                  />
                  <motion.p
                    variants={fade}
                    className="font-grotesk text-base md:text-xl flex items-center pr-2"
                  >
                    {item.label}
                  </motion.p>
                  {item.values.map((value, index) => (
                    <motion.div
                      key={index}
                      variants={fade}
                      className="border-l border-line min-h-11 px-2 flex items-center justify-center text-center font-dmsans text-xs md:text-[15px]"
                    >
                      {typeof value === "string" ? (
                        <span className="opacity-75">{value}</span>
                      ) : value ? (
                        <Check />
                      ) : (
                        <Cross />
                      )}
                    </motion.div>
                  ))}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default ComparisonContent;