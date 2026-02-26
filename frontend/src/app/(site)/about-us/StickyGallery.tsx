"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const items = [
  {
    id: 1,
    title: "Initial Concept",
    text: "Every project begins with a spark. We delve deep into the site's history, topography, and cultural context to unearth a narrative that anchors the design.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2531&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Design Development",
    text: "Transitioning from abstract ideas to concrete forms. We iterate relentlessly, refining proportions, materials, and light to create spaces that resonate.",
    image:
      "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2400&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Technical Precision",
    text: "Beauty lies in the details. Every joint and material transition is executed with precision.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2700&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Final Realization",
    text: "The moment vision becomes reality. Construction supervised with precision.",
    image:
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=2700&auto=format&fit=crop",
  },
];

export default function StickyGallery() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section className="bg-[#F5F1E8] text-[#722f37] relative">
      <div
        ref={containerRef}
        className="relative flex flex-col md:flex-row h-[400vh]"
      >
        <div className="hidden md:block w-1/2 h-screen sticky top-0 overflow-hidden">
          {items.map((item, index) => {
            const start = index * 0.25;
            const end = start + 0.25;

            const opacity = useTransform(
              scrollYProgress,
              [start, start + 0.05, end - 0.05, end],
              [0, 1, 1, 0]
            );

            const scale = useTransform(
              scrollYProgress,
              [start, end],
              [1.1, 1]
            );

            return (
              <motion.div
                key={item.id}
                style={{ opacity, zIndex: index }}
                className="absolute inset-0 w-full h-full"
              >
                <motion.img
                  style={{ scale }}
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-[#F5F1E8]/10" />
              </motion.div>
            );
          })}
        </div>

        <div className="w-full md:w-1/2">
          {items.map((item) => (
            <div
              key={item.id}
              className="h-screen flex items-center justify-center p-12 md:p-24 border-l border-[#722f37]/10"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ margin: "-20%" }}
              >
                <span className="text-primary text-sm mb-4 block">
                  0{item.id}
                </span>
                <h3 className="text-4xl md:text-5xl mb-6">
                  {item.title}
                </h3>
                <p className="text-lg text-[#722f37]/80 leading-relaxed font-light">
                  {item.text}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}