import { Code, ExternalLink } from "lucide-react";
import { projectButtons, projects, sections, type Project } from "@/data/portfolio";
import { outlineButton, primaryButton } from "./buttonStyles";
import { Section } from "./Section";

function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon;
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card/70 transition-all hover:-translate-y-1 hover:border-primary/50">
      <div
        aria-hidden="true"
        className="relative flex h-40 items-center justify-center overflow-hidden"
        style={{ backgroundImage: project.gradient }}
      >
        <Icon className="absolute -right-6 -bottom-8 size-40 text-foreground/15" strokeWidth={1} />
        <span className="inline-flex size-16 items-center justify-center rounded-2xl border border-foreground/25 bg-background/25 text-foreground backdrop-blur-sm">
          <Icon className="size-8" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold">{project.title}</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-border bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <a href={project.demoUrl} className={`${primaryButton} px-5 py-2.5`}>
            <ExternalLink className="size-4" />
            {projectButtons.demo}
          </a>
          <a href={project.codeUrl} className={`${outlineButton} px-5 py-2.5`}>
            <Code className="size-4" />
            {projectButtons.code}
          </a>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section {...sections.projects}>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}
