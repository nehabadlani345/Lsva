"use client";

import React, { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useAnimation,
  type Variant,
} from "framer-motion";

interface Props {
  children: React.ReactNode;
  width?: "fit-content" | "100%";
  className?: string;
  delay?: number;
  variant?: "fadeIn" | "slideUp" | "slideLeft" | "slideRight";
}

export default function Reveal({
  children,
  width = "fit-content",
  className = "",
  delay = 0.25,
  variant = "slideUp",
}: Props) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const mainControls = useAnimation();

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
    }
  }, [isInView, mainControls]);

  const variants: Record<
    string,
    { hidden: Variant; visible: Variant }
  > = {
    fadeIn: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { duration: 0.8, delay },
      },
    },
    slideUp: {
      hidden: { opacity: 0, y: 75 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, delay, ease: "easeOut" },
      },
    },
    slideLeft: {
      hidden: { opacity: 0, x: -75 },
      visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.8, delay, ease: "easeOut" },
      },
    },
    slideRight: {
      hidden: { opacity: 0, x: 75 },
      visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.8, delay, ease: "easeOut" },
      },
    },
  };

  return (
    <div
      ref={ref}
      style={{ position: "relative", width, overflow: "hidden" }}
      className={className}
    >
      <motion.div
        variants={variants[variant]}
        initial="hidden"
        animate={mainControls}
      >
        {children}
      </motion.div>
    </div>
  );
}