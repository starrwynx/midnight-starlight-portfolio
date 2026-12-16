import { sections, skills } from "@/data/portfolio";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section {...sections.skills}>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {skills.map(({ name, icon: Icon }) => (
          <li
            key={name}
            className="flex min-w-0 flex-col gap-4 rounded-2xl border border-border bg-card/70 p-5 transition-all hover:-translate-y-1 hover:border-primary/50"
          >
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
              <Icon className="size-5" />
            </span>
            <span className="font-semibold leading-snug">{name}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
