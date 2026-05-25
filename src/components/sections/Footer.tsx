import Link from "next/link";
import { site, memberships } from "@/data/site";
import { Card, CardContent } from "@/components/ui/card";
import {
  Mail,
  Calendar,
  BookOpen,
  Linkedin,
  Github,
  Instagram,
  ExternalLink,
  ChevronRight,
} from "lucide-react";

export function Footer() {
  const socialLinks = [
    { href: site.linkedin, label: "LinkedIn", icon: Linkedin },
    { href: site.github, label: "GitHub", icon: Github },
    { href: site.instagram, label: "Instagram", icon: Instagram },
  ].filter((item): item is { href: string; label: string; icon: typeof Linkedin } => Boolean(item.href));

  const contactLinks = [
    {
      href: `mailto:${site.email}`,
      label: "Email",
      description: site.email,
      icon: Mail,
      external: false,
    },
    site.calendlyUrl
      ? {
          href: site.calendlyUrl,
          label: "Let's Talk",
          description: "Schedule a Call",
          icon: Calendar,
          external: true,
        }
      : null,
    site.blogUrl
      ? {
          href: site.blogUrl,
          label: "Blog",
          description: "Read my blog",
          icon: BookOpen,
          external: true,
        }
      : null,
  ].filter(Boolean);

  return (
    <footer className="pt-4 pb-12 md:pt-6 md:pb-16">
      <div className="container mx-auto max-w-3xl px-4">
        <Card>
          <CardContent className="p-6 md:p-8">
            <div className="grid items-start gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* A member of */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-xs font-semibold text-foreground">
              A member of
            </h3>
            <ul className="space-y-2">
              {memberships.map((m) => (
                <li key={m.name}>
                  <Link
                    href={m.href}
                    target="_blank"
                    rel="noopener"
                    className="flex items-start gap-2 rounded-lg border border-border/40 bg-muted/50 px-3 py-2 text-xs font-normal text-foreground shadow-sm transition hover:bg-muted/70"
                  >
                    <span className="line-clamp-2 min-w-0 flex-1">{m.name}</span>
                    <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-4 text-sm font-medium text-foreground">
              Social Links
            </h3>
            <div className="flex gap-3">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener"
                    className="rounded-md p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                    aria-label={item.label}
                  >
                    <Icon className="h-5 w-5" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Get in touch */}
          <div>
            <h3 className="mb-3 text-xs font-medium text-foreground">
              Get in touch
            </h3>
            <ul className="space-y-1.5 text-xs">
              {contactLinks.map((item) => {
                if (!item) return null;
                const Icon = item.icon;
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener" : undefined}
                      className="flex items-start justify-between gap-2 rounded-md border border-border/40 bg-muted/40 px-2.5 py-1.5 transition hover:bg-muted/60"
                    >
                      <div className="min-w-0">
                        <p className="inline-flex items-center gap-1.5 text-xs text-foreground">
                          <Icon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                          {item.label}
                        </p>
                        <p className="pl-5 text-[11px] text-foreground">{item.description}</p>
                      </div>
                      {item.external && (
                        <ChevronRight className="mt-1.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </footer>
  );
}
