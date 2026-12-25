"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { BatchesArray } from "@/lib/footer";

const windowFor = (days: number) => {
  if (days <= 30) return { label: "30d", text: "text-red-400", bar: "bg-red-400" };
  if (days <= 60) return { label: "60d", text: "text-[#FEF4EC]", bar: "bg-[#FEF4EC]" };
  return { label: "90d", text: "text-accent", bar: "bg-accent" };
};

const FooterShelf = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduceMotion = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    const timer = setInterval(() => setTick((current) => current + 1), 2000);
    return () => clearInterval(timer);
  }, [inView, reduceMotion]);

  return (
    <div
      ref={ref}
      className="hidden xl:grid xl:w-[53%] shrink-0 grid-cols-2 border-t border-line"
    >
      {BatchesArray.map((batch, index) => {
        const days = (((batch.days - tick) % 91) + 91) % 91;
        const state = windowFor(days);

        return (
          <div
            key={batch.id}
            className={`flex h-61 flex-col justify-between border-l border-line p-8 ${
              index < 2 ? "border-b" : ""
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-grotesk text-lg">{batch.product}</p>
                <p className="font-dmsans text-sm opacity-75">Lot {batch.lot}</p>
              </div>
              <span
                className={`border border-current px-2 py-0.5 font-dmsans text-xs transition-colors duration-700 ${state.text}`}
              >
                {state.label}
              </span>
            </div>

            <div>
              <p
                className={`font-grotesk text-6xl leading-none tabular-nums transition-colors duration-700 ${state.text}`}
              >
                {days}
              </p>
              <p className="font-dmsans text-sm opacity-75 mt-2">days to expiry</p>
              <div className="mt-4 h-0.5 bg-line">
                <div
                  className={`h-full transition-[width] duration-[2000ms] ease-linear ${state.bar}`}
                  style={{ width: `${(days / 90) * 100}%` }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FooterShelf;