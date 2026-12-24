"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AboutImagesArray } from "@/lib/about";

const bands = [1.14, 0.88, 1.26, 1.06, 0.84, 1.18];

const bandClip = (index: number) => {
  const top = (index * 100) / bands.length;
  const bottom = 100 - ((index + 1) * 100) / bands.length;
  return `inset(${top}% 0 calc(${bottom}% - 1px) 0)`;
};

const SignalImage = ({
  src,
  alt,
  broken,
}: {
  src: string;
  alt: string;
  broken: boolean;
}) => (
  <>
    {bands.map((stretch, index) => (
      <motion.div
        key={index}
        className="absolute inset-0"
        style={{ clipPath: bandClip(index) }}
        animate={{ scaleX: broken ? stretch : 1 }}
        transition={{ duration: broken ? 0.45 : 0.6, ease: "easeInOut" }}
      >
        <Image
          src={src}
          alt={index === 0 ? alt : ""}
          fill
          priority
          sizes="(min-width: 1024px) 90vw, 100vw"
          className="object-cover"
        />
      </motion.div>
    ))}
  </>
);

const FadeImage = ({ src, alt }: { src: string; alt: string }) => (
  <AnimatePresence initial={false}>
    <motion.div
      key={src}
      className="absolute inset-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 80vw, 80vw"
        className="object-cover"
      />
    </motion.div>
  </AnimatePresence>
);

const AboutImages = () => {
  const reduceMotion = useReducedMotion();
  const [order, setOrder] = useState(AboutImagesArray);
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;

    let swap: ReturnType<typeof setTimeout> | undefined;

    const timer = setInterval(() => {
      setBroken(true);

      swap = setTimeout(() => {
        setOrder(([a, b, c]) => [b, c, a]);
        setBroken(false);
      }, 500);
    }, 6000);

    return () => {
      clearInterval(timer);
      clearTimeout(swap);
    };
  }, [reduceMotion]);

  const [big, top, bottom] = order;

  return (
    <>
      <div className="relative aspect-4/3 lg:aspect-auto overflow-hidden">
        <SignalImage src={big.img} alt={big.alt} broken={broken} />
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-1 lg:grid-rows-2">
        {[top, bottom].map((image, index) => (
          <div
            key={index}
            className="relative aspect-3/2 lg:aspect-auto overflow-hidden"
          >
            <FadeImage src={image.img} alt={image.alt} />
          </div>
        ))}
      </div>
    </>
  );
};

export default AboutImages;
