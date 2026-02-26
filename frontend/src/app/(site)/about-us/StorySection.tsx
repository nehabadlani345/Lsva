"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface Props {
  image: string;
  title: string;
  text: string;
  reversed?: boolean;
}

export default function StorySection({
  image,
  title,
  text,
  reversed = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const yParallax = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0, 1, 1, 0]
  );

  return (
    <section
      ref={ref}
     className="bg-[#F5F1E8] py-24 md:py-32 overflow-hidden relative"
    >
      <div
        className={`max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24 ${
          reversed ? "md:flex-row-reverse" : ""
        }`}
      >
        <motion.div style={{ opacity }} className="w-full md:w-1/2 z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false, margin: "-100px" }}
          >
            <h2 className="text-4xl md:text-6xl text-[#722f37] mb-8 leading-[1.1]">
              {title}
            </h2>
            <p className="text-lg text-[#722f37]/80 leading-loose max-w-md font-light">
              {text}
            </p>
          </motion.div>
        </motion.div>

        <div className="w-full md:w-1/2 aspect-[3/4] md:aspect-[4/5] overflow-hidden relative shadow-2xl">
          <motion.div
            style={{ y: yParallax }}
            className="absolute inset-0 w-full h-[120%] -top-[10%]"
          >
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover grayscale brightness-95 contrast-105"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}