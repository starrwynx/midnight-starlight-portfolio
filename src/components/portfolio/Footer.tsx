import { Mail, Send } from "lucide-react";
import { contactLinks, contactText, footerText, profile } from "@/data/portfolio";

const iconLink =
  "inline-flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground";

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-center text-sm text-muted-foreground sm:text-left">
          © {new Date().getFullYear()} {profile.name}. {footerText.rights}
        </p>
        <div className="flex gap-3">
          <a href={contactLinks.email} aria-label={contactText.emailLabel} className={iconLink}>
            <Mail className="size-4" />
          </a>
          <a
            href={contactLinks.telegram}
            target="_blank"
            rel="noreferrer"
            aria-label={contactText.telegramLabel}
            className={iconLink}
          >
            <Send className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
