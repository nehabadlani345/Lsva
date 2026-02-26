"use client";

import { motion } from "framer-motion";

export default function DevelopmentIntro() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#F5F1E8]">

      {/* Sharp Background Image */}
      <motion.img
        src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2787&auto=format&fit=crop"
        initial={{ scale: 1.03 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 w-full h-full object-cover"
        alt="Development Showcase"
      />

      {/* Very Subtle Gradient for readability (not visible as overlay) */}
      {/* <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20" /> */}

      {/* Content */}
      <div className="absolute inset-0 z-10 flex flex-col justify-center items-center text-center px-6">

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-5xl md:text-8xl font-playfair text-[#722f37] mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.15)]"
        >
          Curated Excellence.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-[#722f37] text-lg md:text-xl tracking-wide font-light drop-shadow-[0_2px_8px_rgba(0,0,0,0.12)]"
        >
          A portfolio of uncompromising quality.
        </motion.p>

      </div>
    </div>
  );
}