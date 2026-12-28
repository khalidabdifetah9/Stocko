import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { SignupSteps } from "@/lib/signup";

const accent = "var(--color-accent, #A9E78F)";
const light = `color-mix(in srgb, ${accent} 60%, white)`;
const pale = `color-mix(in srgb, ${accent} 30%, white)`;
const gradient = `linear-gradient(135deg, ${light}, ${accent}, ${pale}, ${accent}, ${light})`;

const AnimatedGradient = () => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="flex flex-1 flex-col justify-between gap-16 rounded-4xl px-6 py-10 md:px-15 lg:pt-16 lg:pb-29"
      style={{ backgroundImage: gradient, backgroundSize: "300% 300%" }}
      animate={
        reduceMotion
          ? {}
          : { backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }
      }
      transition={{ duration: 20, ease: "easeInOut", repeat: Infinity }}
    >
      <div className="relative">
        <Link className="underline font-dmsans text-xl" href={"/"}>
          Back To Home
        </Link>
      </div>

      <div>
        <span className="inline-flex h-12 items-center rounded-full bg-[#FEF4EC]/60 px-7 font-dmsans">
          Join Us Today
        </span>
        <h1 className="font-grotesk text-3xl mt-4">Create you account here</h1>
        <p className="font-dmsans text-[15px] opacity-75 mt-1">
          A couple of steps to get your started and everything is on the way
        </p>

        <div className="mt-20 grid gap-4 sm:grid-cols-3">
          {SignupSteps.map((step) => (
            <div
              key={step.id}
              className={`flex h-28 flex-col justify-between rounded-2xl p-4 sm:h-38 ${
                step.id === 1 ? "bg-[#FEF4EC]" : "bg-[#FEF4EC]/30"
              }`}
            >
              <span
                className={`flex size-8 items-center justify-center rounded-full font-dmsans text-sm ${
                  step.id === 1 ? "bg-accent" : "bg-accent/40"
                }`}
              >
                {step.id}
              </span>
              <p className="font-dmsans text-[15px] max-w-26">{step.label}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default AnimatedGradient;
