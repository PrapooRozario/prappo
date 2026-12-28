import { getProjects } from "@/lib/data/projects";
import WorkShowcase from "./WorkShowcase";

export default async function WorkGrid() {
  const projects = await getProjects();
  return <WorkShowcase projects={projects} />;
}
