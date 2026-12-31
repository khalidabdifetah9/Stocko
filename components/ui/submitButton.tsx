import React from "react";
import { motion, useReducedMotion } from "framer-motion";
interface buttonprops {
  loading: boolean;
  label: string;
  LoadingLable: string;
}
const Button = ({ loading, label, LoadingLable }: buttonprops) => {
  const reduceMotion = useReducedMotion();

  return (
    <div>
      <button
        type="submit"
        disabled={loading}
        aria-busy={loading}
        className="relative h-12 w-full cursor-pointer overflow-hidden rounded-md bg-accent font-dmsans text-[15px] disabled:cursor-wait"
      >
        {loading && !reduceMotion && (
          <motion.span
            className="absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent via-white/50 to-transparent"
            initial={{ x: "-100%" }}
            animate={{ x: "300%" }}
            transition={{
              duration: 1.4,
              ease: "easeInOut",
              repeat: Infinity,
            }}
          />
        )}

        <span className="relative">{loading ? LoadingLable : label}</span>
      </button>
    </div>
  );
};

export default Button;
