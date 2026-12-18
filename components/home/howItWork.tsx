"use client";

import React from "react";
import Image from "next/image";
import { MotionConfig, motion, type MotionProps } from "framer-motion";
import { StepsArray } from "@/lib/howitworks";

const columns =
  "grid gap-y-10 md:gap-y-0 md:grid-cols-3 md:gap-x-10 lg:gap-x-20 px-4 md:px-8 lg:px-15";

const viewport = { once: true, amount: 0.3 } as const;

const draw = { duration: 1.4, ease: "easeInOut" } as const;
const stepMotion = (index: number): MotionProps =>
  index === 0
    ? {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        transition: { duration: 1.1, ease: "easeOut" },
      }
    : {
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        transition: { duration: 0.5, delay: 0.9 + index * 0.25 },
      };

const HowItWorksContent = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section id="how-it-works" className="relative">
        <div className={`${columns} absolute inset-0 pointer-events-none`}>
          <motion.div
            className="col-start-2 hidden md:block border-r border-line"
            style={{ originY: 0 }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={viewport}
            transition={draw}
          />
        </div>

        <div className={`${columns} pt-12 pb-11 lg:pt-25`}>
          <motion.div
            className="md:col-span-2"
            initial={{ opacity: 0, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={viewport}
            transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          >
            <h2 className="font-grotesk leading-[1.15] text-4xl md:text-5xl xl:text-[64px]">
              Three steps, and only <br className="hidden xl:block" /> the first
              one is real work
            </h2>
            <p className="font-dmsans max-w-130 mt-3 text-[15px] opacity-75">
              There is nothing to install and no server to rent. If your staff
              can use the barcode scanner at the till, they can do this on the
              phone they already carry.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="h-px bg-line"
          style={{ originX: 0 }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={viewport}
          transition={draw}
        />

        <div className={`${columns} pt-12 pb-16 lg:pt-26 lg:pb-90`}>
          {StepsArray.map((step, index) => (
            <motion.div
              key={step.id}
              className="py-2 pr-4 border-line md:first:border-r md:last:border-r"
              viewport={viewport}
              {...stepMotion(index)}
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
            </motion.div>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
};

export default HowItWorksContent;
