"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function VisionSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;

    if (!section || !bg) return;

    // Parallax background
    gsap.to(bg, {
      y: "-15%",
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

 return (
  <section ref={sectionRef} className="vision-section">
    {/* Background */}
    <div ref={bgRef} className="vision-bg">
      <img
        src="visionHome.jpg"
        alt="Vision Background"
      />
    </div>

    {/* Overlay content */}
    <div className="vision-content">

      {/* Heading */}
      <div className="vision-heading">
        <h1>
          LEADING <span className="small-text">the</span> VISION
        </h1>
      </div>

      {/* Center Image */}
      <div className="vision-center-image">
        <img src="/vision.jpeg" alt="Vision" />
      </div>

      {/* Text */}
     <div className="vision-text">
  <p>
    Redefining luxury through seamless integration of architecture,
    interior and product design.
  </p>

  <button className="vision-btn">
    VIEW STUDIO
  </button>
</div>

{/* 
      <div className="vision-btn">
                <button className="vision-btn">
            VIEW STUDIO
          </button>
      </div> */}


    </div>
  </section>
);
}