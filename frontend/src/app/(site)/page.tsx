import HomeClient from "../HomeClient";
import { getFeaturedProjects, getFeaturedNewsletters } from "../api/strapi";

export default async function HomePage() {
  const projects = await getFeaturedProjects();
  const newsletters = await getFeaturedNewsletters();

  return (
    <HomeClient
      projects={projects}
      newsletters={newsletters}
    />
  );
}