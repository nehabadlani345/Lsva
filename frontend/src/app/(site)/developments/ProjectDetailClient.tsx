"use client";

import { useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "../../../components/arc/shared/Reveal";
import Section from "../../../components/arc/shared/Section";
import Link from "next/link";

export default function ProjectDetailClient({ project }: any) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 250]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project.slug]);

  console.log("PROJECT DATA:", project);
  return (
    <div>
      {/* ================= HERO ================= */}
      <div className="relative h-screen w-full overflow-hidden">
        <motion.div
          style={{ y }}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={project.coverImage || project.heroImage}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
        </motion.div>

        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-20 text-white z-10">
          <Reveal delay={0.2} variant="slideUp">
            <h1 className="text-5xl md:text-8xl font-playfair font-bold mb-4">
              {project.title}
            </h1>
          </Reveal>

          <Reveal delay={0.4} variant="fadeIn">
            <div className="flex gap-8 text-sm md:text-lg tracking-widest uppercase font-light opacity-80">
              <span>{project.location || "Location"}</span>
              {project.year && <span>{project.year}</span>}
            </div>
          </Reveal>
        </div>
      </div>

      {/* ================= STORY SECTION ================= */}
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <Reveal>
              <h3 className="text-sm font-bold uppercase tracking-widest text-primary/40 mb-4">
                The Brief
              </h3>
              <p className="text-xl font-playfair leading-tight">
                Reimagining heritage for the modern era.
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-8">
            <Reveal delay={0.2}>
              <p className="text-lg text-primary/70 leading-relaxed font-light">
                {project.description}
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

     {/* ================= IMAGE GRID ================= */}
{Array.isArray(project.images) && project.images.length > 0 && (
  <Section className="pt-0">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {project.images.map((img: any, index: number) => {
        const imageUrl =
          typeof img === "string"
            ? img
            : img?.url
            ? img.url
            : img?.attributes?.url
            ? img.attributes.url
            : null;

        if (!imageUrl) return null;

        return (
          <Reveal
            key={index}
            delay={index * 0.2}
            width="100%"
            className={index === 2 ? "md:col-span-2" : ""}
          >
            <div className="overflow-hidden h-[60vh] w-full">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8 }}
                src={imageUrl}
                alt={`Detail ${index}`}
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        );
      })}
    </div>
  </Section>
)}

      {/* ================= NEXT PROJECT ================= */}
      <div className="h-screen flex items-center justify-center bg-charcoal text-white text-center">
        <Link href="/developments" className="group">
          <span className="text-sm uppercase tracking-widest opacity-50 mb-4 block group-hover:opacity-100 transition-opacity">
            Back to Developments
          </span>
          <h2 className="text-6xl md:text-8xl font-playfair group-hover:text-accent transition-colors">
            View More Projects
          </h2>
        </Link>
      </div>
    </div>
  );
}