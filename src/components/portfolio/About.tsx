import { GraduationCap } from "lucide-react";
import { profile, sections } from "@/data/portfolio";
import { Section } from "./Section";

export function About() {
  const { education } = profile;
  return (
    <Section {...sections.about}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12">
        <p className="text-lg leading-relaxed text-muted-foreground">{profile.about}</p>
        <div className="rounded-2xl border border-border bg-card/70 p-6 sm:p-8">
          <span className="inline-flex size-12 items-center justify-center rounded-xl bg-accent text-primary">
            <GraduationCap className="size-6" />
          </span>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-star">
            {education.label}
          </p>
          <h3 className="mt-2 text-xl font-bold">{education.place}</h3>
          <p className="mt-2 text-muted-foreground">{education.track}</p>
        </div>
      </div>
    </Section>
  );
}
