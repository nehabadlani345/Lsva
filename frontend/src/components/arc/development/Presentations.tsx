"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

interface Presentation {
  id: number;
  title: string;
  slug: string;
  coverImage: string;
}

export default function Presentations({
  presentations,
}: {
  presentations: Presentation[];
}) {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-50%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-[#F5F1E8]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="absolute top-12 left-12 z-10">
          <h2 className="text-4xl md:text-5xl font-playfair text-[#722f37]">
            Insights & Presentations
          </h2>
        </div>

        <motion.div style={{ x }} className="flex gap-12 px-12">
          {presentations.map((item) => (
            <Link
              key={item.id}
              href={`/presentations/${item.slug}`}
              className="group relative h-[60vh] w-[80vw] md:w-[40vw] flex-shrink-0 overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 bg-[#722f37]/5 group-hover:bg-[#722f37]/0 transition-colors z-10" />

             {item.coverImage && item.coverImage.trim() !== "" ? (
  <img
    src={item.coverImage}
    alt={item.title}
    className="w-full h-full object-cover transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-110"
  />
) : (
  <div className="w-full h-full bg-neutral-200 flex items-center justify-center text-sm text-neutral-500">
    No Preview Available
  </div>
)}

              <div className="absolute bottom-0 left-0 p-8 z-20 text-[#722f37]">
                {/* <span className="text-white/60 text-sm tracking-widest">
                  {item.year}
                </span> */}
                <h3 className="text-3xl font-playfair mt-2">
                  {item.title}
                </h3>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}