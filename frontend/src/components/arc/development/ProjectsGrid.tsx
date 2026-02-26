"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export interface DevProject {
  id: number;
  title: string;
  slug: string;
  location: string;
  heroImage: string;
  size: "large" | "medium" | "tall";
  description?: string;
}

// interface Props {
//   projects: Project[];
// }

export default function ProjectsGrid({ projects }: { projects: DevProject[] }) {
  return (
    <section className="py-24 bg-[#F5F1E8]">
      <div className="max-w-7xl mx-auto px-6">
       <h2 className="text-4xl font-playfair mb-16 text-[#722f37]">Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-[300px] md:auto-rows-[350px] gap-6">
          {projects.map((project) => {
            const spanClass = {
              large: "md:col-span-2 md:row-span-2",
              medium: "md:col-span-1 md:row-span-1",
              tall: "md:col-span-1 md:row-span-2",
            }[project.size];

            return (
              <Link
                key={project.id}
                href={`/developments/${project.slug}`}
                className={`relative group overflow-hidden block ${spanClass}`}
              >
                <motion.img
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.7 }}
                  src={project.heroImage}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-[#722f37]/10 group-hover:bg-[#722f37]/20 transition-colors duration-500" />

                <div className="absolute bottom-0 left-0 p-8 text-[#722f37] z-10">
                  <p className="text-xs uppercase tracking-widest opacity-70">
                    {project.location}
                  </p>
                  <h3 className="text-2xl font-playfair mt-2">
                    {project.title}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}