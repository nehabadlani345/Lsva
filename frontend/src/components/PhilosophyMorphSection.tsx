"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export default function PhilosophyMorphSection() {
  const sectionRef = useRef<HTMLDivElement>(null);


useEffect(() => {
  if (!sectionRef.current) return;

  let splitInstance: SplitType | null = null;

  const ctx = gsap.context(() => {

    document.fonts.ready.then(() => {

      // Prevent double splitting
      const existing = document.querySelector("#morph-text .word");
      if (existing) return;

      splitInstance = new SplitType("#morph-text", { types: "words" });
      const words = splitInstance.words;

      const targetWords = [
        "CRAFTING",
        "TIMELESS",
        "SPACES",
        "VISION,",
        "PRECISION",
        "INTENT."
      ];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=150%",
          scrub: 1,
          pin: sectionRef.current?.querySelector(".sticky-wrapper"),
        }
      });

      gsap.set("#morph-text", { textAlign: "center" });

      tl.to(".flow-break", {
        width: 0,
        margin: 0,
        duration: 1,
        ease: "power2.inOut"
      }, 0);

      words.forEach((word: HTMLElement) => {
        const txt = word.innerText.trim();
        const isTarget = targetWords.some(target => txt.includes(target));

        if (
          txt.includes("TIMELESS") ||
          txt.includes("SPACES") ||
          txt.includes("VISION")
        ) {
          word.classList.add("wide-gap");
        }

        if (!isTarget) {
          tl.to(word, {
            opacity: 0,
            y: gsap.utils.random(-100, 100),
            x: gsap.utils.random(-50, 50),
            filter: "blur(10px)",
            duration: 1.5,
            ease: "power2.out"
          }, 0);
        } else {
          tl.to(word, {
            color: "#722f37",
            scale: 1.2,
            fontWeight: "400",
            duration: 1.5,
            ease: "power2.inOut"
          }, 0);
        }
      });

    });

  }, sectionRef);

  return () => {
    ctx.revert(); // kills only this component's animations safely
    if (splitInstance) splitInstance.revert(); // restores original DOM
  };

}, []);
  return (
    <section
      ref={sectionRef}
      className="master-container"
      id="about"
    >
      <div className="image-field">
        <div className="img-box i2">
          <img src="11.png" />
        </div>
        <div className="img-box i3">
          <img src="12.png" />
        </div>
        <div className="img-box i4">
          <img src="14.png" />
        </div>
        <div className="img-box i5">
          <img src="15.png" />
        </div>
        <div className="img-box i1">
          <img src="https://images.unsplash.com/photo-1505691723518-36a5ac3b2f4a" />
        </div>
      </div>

      <div className="sticky-wrapper">
        <div className="text-stage">
          <h1 className="main-sentence" id="morph-text">
            Our STUDIO SCULPTS <br className="flow-break" />
            ENVIRONMENTS that express <br className="flow-break" />
           identity and emotion, CRAFTING <br className="flow-break" />
           TIMELESS SPACES through VISION, <br className="flow-break" />
            PRECISION and deliberate <br className="flow-break" />
            INTENT.
          </h1>
        </div>
      </div>
    </section>
  );
}
