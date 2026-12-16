import { Mail, Send, type LucideIcon } from "lucide-react";
import { contactLinks, contactText, profile, sections } from "@/data/portfolio";
import { ContactForm } from "./ContactForm";
import { Section } from "./Section";

function ContactLink(props: { href: string; label: string; value: string; icon: LucideIcon }) {
  const Icon = props.icon;
  const external = props.href.startsWith("http");
  return (
    <a
      href={props.href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card/70 p-5 transition-all hover:-translate-y-0.5 hover:border-primary/50"
    >
      <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
        <Icon className="size-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm text-muted-foreground">{props.label}</span>
        <span className="block truncate font-semibold">{props.value}</span>
      </span>
    </a>
  );
}

export function Contact() {
  return (
    <Section {...sections.contact}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-12">
        <div className="min-w-0">
          <p className="text-lg leading-relaxed text-muted-foreground">{contactText.lead}</p>
          <div className="mt-8 grid gap-4">
            <ContactLink
              href={contactLinks.email}
              label={contactText.emailLabel}
              value={profile.email}
              icon={Mail}
            />
            <ContactLink
              href={contactLinks.telegram}
              label={contactText.telegramLabel}
              value={`@${profile.telegram}`}
              icon={Send}
            />
          </div>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
