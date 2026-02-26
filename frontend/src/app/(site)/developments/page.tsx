import DevelopmentIntro from "../../../components/arc/development/DevelopmentIntro";
import ProjectsGrid from "../../../components/arc/development/ProjectsGrid";
import Presentations from "../../../components/arc/development/Presentations";
import { getAllProjects } from "../../../app/api/strapi";
import { getAllPresentations } from "../../../app/api/strapi";

export default async function DevelopmentPage() {
  const allProjects = await getAllProjects();

  const devProjects = allProjects
  .filter((project) => project.featured === false)
  .map((project, index) => ({
    id: project.id,
    title: project.title,
    slug: project.slug,

    // SAFE ACCESS
    location:
      "location" in project && project.location
        ? project.location
        : "Location",

    heroImage:
      "coverImage" in project && project.coverImage
        ? project.coverImage
        : "",

    size: (["large", "medium", "tall"][index % 3] as
      | "large"
      | "medium"
      | "tall"),

    description:
      "description" in project && project.description
        ? project.description
        : "",
  }));

  const allPresentations = await getAllPresentations();

const mappedPresentations = allPresentations.map((item) => ({
  id: item.id,
  title: item.title,
  year: item.year,
  slug: item.slug,
  coverImage: item.coverImage,
}));
  // return <ProjectsGrid projects={devProjects} />;
   return (
    <div className="w-full">
      <DevelopmentIntro />
      <ProjectsGrid projects={devProjects} />
      <Presentations presentations={mappedPresentations} />
    </div>
  );
}