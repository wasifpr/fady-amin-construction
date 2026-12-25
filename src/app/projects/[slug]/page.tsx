import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects, getProjectBySlug } from "@/data/projects";
import { ProjectDetailView } from "@/components/ProjectDetailView";
import { assetPath } from "@/lib/assetPath";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return { title: "Project Not Found | FADY AMIN" };
  }
  return {
    title: `${project.title.en} | FADY AMIN Construction & Finishing`,
    description: `${project.tag.en} in ${project.location.en} by FADY AMIN Construction & Finishing.${
      project.generalContractor
        ? ` General Contractor: ${project.generalContractor.en}.`
        : ""
    }`,
    openGraph: {
      title: `${project.title.en} | FADY AMIN`,
      images: [assetPath(project.coverImage)],
    },
  };
}

export default function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const index = projects.findIndex((p) => p.slug === params.slug);
  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  const prevProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <ProjectDetailView
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
