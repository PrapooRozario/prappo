import { Suspense } from "react";
import { fetchTechCategories, fetchTechItems } from "@/lib/api";
import TechClient from "./TechClient";

async function TechLoader() {
  let categories = [];
  let items = [];
  try {
    const [categoriesRes, itemsRes] = await Promise.all([
      fetchTechCategories(),
      fetchTechItems(),
    ]);
    categories = categoriesRes?.data || categoriesRes || [];
    items = itemsRes?.data || itemsRes || [];
  } catch (error) {
    console.error("Error fetching tech stack:", error);
  }

  return <TechClient initialCategories={categories} initialItems={items} />;
}

export default function TechPage() {
  return (
    <div className="min-h-screen p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <a href="/admin/dashboard" className="font-mono text-sm uppercase tracking-widest text-black/60 hover:text-black">
          &larr; Back to Dashboard
        </a>
      </div>
      <h1 className="text-3xl font-sans uppercase border-b border-black/20 pb-4 mb-8">Manage Tech Stack</h1>
      <Suspense fallback={<div className="font-mono text-sm text-black/50 uppercase tracking-widest">Loading tech stack...</div>}>
        <TechLoader />
      </Suspense>
    </div>
  );
}
