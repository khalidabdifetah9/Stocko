"use client";

import React from "react";
import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import { TestimonialsArray, type Testimonial } from "@/lib/testimonials";

const copies = [0, 1, 2];

const TestimonialCard = ({
  item,
  hidden,
}: {
  item: Testimonial;
  hidden: boolean;
}) => (
  <figure
    aria-hidden={hidden}
    className="w-68 shrink-0 mr-7 bg-accent/5 px-6 py-9"
  >
    <figcaption className="flex items-center gap-2">
      <Image
        src={item.avatar}
        alt=""
        width={56}
        height={56}
        className="size-14 rounded-full object-cover"
      />
      <div>
        <p className="flex items-center gap-2 font-grotesk text-[15px]">
          {item.name}
          <Image
            src="/verified.svg"
            alt="Verified"
            width={16}
            height={16}
          />
        </p>
        <p className="font-mono text-[13px] tracking-widest opacity-50">
          {item.handle}
        </p>
      </div>
    </figcaption>

    <blockquote className="font-dmsans text-base tracking-wide leading-6 opacity-75 mt-5">
      “{item.quote}”
    </blockquote>
  </figure>
);

const TestimonialsContent = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative">
        <div className="absolute inset-y-0 right-45 hidden lg:block w-px bg-line" />
        <div className="absolute bottom-0 top-61 left-20 hidden lg:block w-px bg-line" />

        <div className="border-b border-line px-4 md:px-8 lg:px-15 pt-12 pb-8 lg:pt-23">
          <h2 className="font-grotesk leading-[1.2] text-4xl md:text-5xl xl:text-[64px]">
            What Owners say <br className="hidden xl:block" /> about Stocko
          </h2>
        </div>

        <div className="pt-10 pb-16 lg:pt-20 lg:pb-32">
          <div className="overflow-hidden lg:ml-20 lg:mr-45">
            <motion.div
              className="flex w-max items-start"
              animate={{ x: "-33.3333%" }}
              transition={{ duration: 50, ease: "linear", repeat: Infinity }}
            >
              {copies.map((copy) =>
                TestimonialsArray.map((item) => (
                  <TestimonialCard
                    key={`${copy}-${item.id}`}
                    item={item}
                    hidden={copy > 0}
                  />
                )),
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default TestimonialsContent;
