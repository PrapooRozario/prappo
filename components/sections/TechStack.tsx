import { getTechStack } from "@/lib/data/tech-stack";
import { TechStackClient } from "./TechStackClient";

export default async function TechStack() {
  const techCategories = await getTechStack();
  return <TechStackClient categories={techCategories} />;
}
