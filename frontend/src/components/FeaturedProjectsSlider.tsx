"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLayoutEffect } from "react";
interface Project {
  id: number;
  title: string;
  slug: string;
  coverImage: string;
  description: string;
}

interface Props {
  projects: Project[];
}

export default function FeaturedProjectsSlider({ projects }: Props) {
  if (!projects || projects.length === 0) return null;

  const trackRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const total = projects.length;

  // 🔥 create a long repeating strip
  const repeatCount = 100; // visually infinite
  const extendedProjects = Array.from(
    { length: total * repeatCount },
    (_, i) => projects[i % total]
  );

  const middleIndex = Math.floor(extendedProjects.length / 2);

  const [currentIndex, setCurrentIndex] = useState(middleIndex);
  const [translate, setTranslate] = useState(0);

  // ---------------- POSITION ----------------
 useLayoutEffect(() => {
  if (!trackRef.current) return;

  const timer = setTimeout(() => {
    const card = trackRef.current?.querySelector(
      ".project-card"
    ) as HTMLElement;

    if (!card) return;

    const style = window.getComputedStyle(card);

    const step =
      card.offsetWidth +
      parseFloat(style.marginLeft) +
      parseFloat(style.marginRight);

    const offset =
      window.innerWidth / 2 -
      card.offsetWidth / 2 -
      parseFloat(style.marginLeft);

    setTranslate(-currentIndex * step + offset);
  }, 50); // small delay ensures layout stable

  return () => clearTimeout(timer);
}, [currentIndex]);
  // ---------------- NAVIGATION ----------------
  const next = () => {
    setCurrentIndex((prev) => prev + 1);
  };

  const prev = () => {
    setCurrentIndex((prev) => prev - 1);
  };

  // ---------------- KEYBOARD ----------------
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // ---------------- CLICK LEFT / RIGHT ----------------
  const handleClick = (e: React.MouseEvent) => {
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect) return;

    const clickX = e.clientX - rect.left;

    if (clickX < rect.width / 2) prev();
    else next();
  };

  // ---------------- DRAG ----------------
  const [startX, setStartX] = useState<number | null>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    setStartX(e.clientX);
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (startX === null) return;

    const diff = e.clientX - startX;

    if (diff > 50) prev();
    if (diff < -50) next();

    setStartX(null);
  };

  return (
   <section className="project-slider-section bg-[#F5F1E8]">
      <div className="slider-header">
       <h1 className="font-bold tracking-wide">
  PROJECTS
</h1>
      </div>

      <div
        ref={wrapperRef}
        className="slider-wrapper"
        onClick={handleClick}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
      >
        <div
          ref={trackRef}
          className="slider-track"
          style={{
            transform: `translateX(${translate}px)`,
            transition:
              "transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)",
          }}
        >
          {extendedProjects.map((project, index) => {
            const isActive = index === currentIndex;

            return (
              <Link
                key={`${project.id}-${index}`}
                href={`/developments/${project.slug}`}
                className={`project-card ${
                  isActive ? "active" : ""
                }`}
              >
                <div className="image-box">
                  {project.coverImage ? (
                    <img
                      src={project.coverImage}
                      alt={project.title}
                    />
                  ) : (
                    <div className="no-image-placeholder" />
                  )}
                </div>

                <div className="info">
                  <h3 className="text-black text-xl md:text-2xl font-medium tracking-wide drop-shadow-md">{project.title}</h3>
                  <p className="text-black/80 text-sm md:text-base mt-2 leading-relaxed">{project.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
