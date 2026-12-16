import { ArrowRight } from "lucide-react";
import { heroButtons, profile, sections } from "@/data/portfolio";
import { outlineButton, primaryButton } from "./buttonStyles";
import { Orbit } from "./Orbit";
import { Starfield } from "./Starfield";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden px-5 sm:px-8">
      <Starfield />
      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-12 py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:py-24">
        <div className="min-w-0">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-star">
            {profile.greeting}
          </p>
          <h1 className="mt-4 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-starlight">{profile.name}</span>
          </h1>
          <p className="mt-5 font-display text-xl font-semibold text-foreground sm:text-2xl">
            {profile.role}
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.intro}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={`#${sections.projects.id}`} className={primaryButton}>
              {heroButtons.projects}
              <ArrowRight className="size-4" />
            </a>
            <a href={`#${sections.contact.id}`} className={outlineButton}>
              {heroButtons.contact}
            </a>
          </div>
        </div>
        <Orbit />
      </div>
    </section>
  );
}
