// // import HeroSection from "../../components/HeroSection";
// // import PhilosophyFloating from "../../../components/PhilosophyMorphSection.tsx";
// // import FeaturedProjectsSlider from "../../../components/FeaturedProjectsSlider";
// // import { getFeaturedProjects } from "../../../app/api/strapi";


// // export default async function HomePage() {
// //   const projects = await getFeaturedProjects();

// //   return (
// //     <main className="pt-14">
// //       <HeroSection />
// //       <PhilosophyFloating />
// //        <FeaturedProjectsSlider projects={projects} />
// //     </main>
// //   );
// // }


// import { getAllProjects } from "../../../api/strapi";
// import { notFound } from "next/navigation";
// import ProjectDetailClient from "../ProjectDetailClient";
// interface PageProps {
//   params: Promise<{
//     slug: string;
//   }>;
// }

// export default async function ProjectDetailPage({ params }: PageProps) {
//   const { slug } = await params; // ✅ required in Next 16

//   const projects = await getAllProjects();

//   const project = projects.find(
//     (p) => p.slug === slug
//   );

//   if (!project) return notFound();

//   return (
//     <main style={{ padding: "8rem 5%" }}>
    
//       <h1>{project.title}</h1>

//       {project.coverImage && (
//         <img
//           src={project.coverImage}
//           alt={project.title}
//           style={{ maxWidth: "100%", marginTop: "2rem" }}
//         />
//       )}

//       <p style={{ marginTop: "2rem" }}>
//         {project.description}
//       </p>

//       <ProjectDetailClient project={project} />
//     </main>
//   );
// }



import { getAllProjects } from "../../../api/strapi";
import { notFound } from "next/navigation";
import ProjectDetailClient from "../ProjectDetailClient";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;

  const projects = await getAllProjects();
  const project = projects.find((p) => p.slug === slug);

  if (!project) return notFound();

  return <ProjectDetailClient project={project} />;
}