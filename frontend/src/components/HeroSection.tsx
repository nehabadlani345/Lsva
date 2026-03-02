"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function HeroSection() {
  const imagesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    const images = imagesRef.current;

    if (!images || images.length === 0) return;

    gsap.set(images.slice(1), { opacity: 0, scale: 1.1 });

    const tl = gsap.timeline({
      repeat: -1,
      defaults: { ease: "power1.inOut" },
    });

    images.forEach((img, i) => {
      const nextImg = images[i + 1] || images[0];

      tl
        .to(img, { opacity: 1, scale: 1, duration: 1.2 })
        .to(img, { opacity: 0, duration: 1.2 }, "+=2")
        .to(nextImg, { opacity: 1, scale: 1, duration: 1.2 }, "<");
    });

    gsap.from(".hero-title", {
      y: 100,
      opacity: 0,
      duration: 1.5,
      ease: "power3.out",
      delay: 0.3,
    });

    gsap.from(".hero-subtitle", {
      y: 50,
      opacity: 0,
      duration: 1.5,
      ease: "power3.out",
      delay: 0.5,
    });

  }, []);

  return (
    <section className="hero-section">
      <div className="hero-images">
        {[
          // "/clubHouseHome.jpg",
          "/hospitalHome.JPEG",
          "/bobHero.jpg",
          "/colonelHero.jpg",
          "/pumarthHomee.jpeg",
          "/AtlantaAuraHome.jpg",
        ].map((src, index) => (
          <img
            key={index}
            src={src}
            ref={(el) => {
              if (el) imagesRef.current[index] = el;
            }}
            className="hero-image"
            alt={`Hero ${index + 1}`}
          />
        ))}
      </div>

      {/* <div className="hero-overlay">
        <h1 className="hero-title">
          Architecture That Defines Space
        </h1>
        <p className="hero-subtitle">
          Timeless. Minimal. Intentional.
        </p>
      </div> */}
    </section>
  );
}
