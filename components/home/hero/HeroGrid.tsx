"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { GridArray } from "@/lib/herogird";

const images = GridArray.filter((grid) => grid.hasimg);
const cellIndexes = GridArray.map((_, index) => index);

const startPositions = images.map((image) => GridArray.indexOf(image));

const glitchIn = {
  opacity: [0, 1, 0.3, 1, 0.6, 1],
  x: [-14, 10, -6, 4, -2, 0],
  clipPath: [
    "inset(40% 0% 40% 0%)",
    "inset(10% 0% 70% 0%)",
    "inset(65% 0% 10% 0%)",
    "inset(25% 0% 30% 0%)",
    "inset(0% 0% 0% 0%)",
    "inset(0% 0% 0% 0%)",
  ],
};

const glitchOut = {
  opacity: [1, 0.4, 1, 0.2, 0],
  x: [0, 8, -10, 14, 0],
  clipPath: [
    "inset(0% 0% 0% 0%)",
    "inset(30% 0% 40% 0%)",
    "inset(70% 0% 5% 0%)",
    "inset(15% 0% 60% 0%)",
    "inset(45% 0% 45% 0%)",
  ],
};

const GlitchImage = ({ src, alt }: { src: string; alt: string }) => (
  <motion.div
    className="relative w-full h-full"
    initial={{ opacity: 0 }}
    animate={{ ...glitchIn, transition: { duration: 0.6, ease: "linear" } }}
    exit={{ ...glitchOut, transition: { duration: 0.4, ease: "linear" } }}
  >
    <Image
      src={src}
      fill
      sizes="(min-width: 1024px) 25vw, 50vw"
      alt={alt}
      className="object-contain"
    />
  </motion.div>
);

const HeroGrid = () => {
  const reduceMotion = useReducedMotion();
  const [positions, setPositions] = useState(startPositions);

  useEffect(() => {
    if (reduceMotion) return;

    const timer = setInterval(() => {
      const shuffled = [...cellIndexes].sort(() => Math.random() - 0.5);
      setPositions(shuffled.slice(0, images.length));
    }, 5000);

    return () => clearInterval(timer);
  }, [reduceMotion]);

  return (
    <div className="w-full lg:w-1/2 grid grid-cols-2 border-t lg:border-t-0 lg:border-l border-line">
      {GridArray.map((grid, cell) => {
        const imageIndex = positions.indexOf(cell);
        const image = imageIndex === -1 ? null : images[imageIndex];

        return (
          <div
            key={grid.id}
            className="relative overflow-hidden aspect-square flex items-center justify-center lg:aspect-auto border-r border-b border-line"
          >
            <AnimatePresence mode="wait">
              {image && (
                <GlitchImage
                  key={image.id}
                  src={image.img}
                  alt={`Grid Image ${image.id}`}
                />
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};

export default HeroGrid;
