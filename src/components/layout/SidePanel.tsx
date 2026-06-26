"use client";

import { useEffect, useState } from "react";
import { Zap } from "lucide-react";
import { IconGithub, IconLinkedin, IconTwitter, IconMail } from "@/components/ui/SocialIcons";
import { config } from "@/data/config";

const NAV_LINKS = [
  { label: "About",      href: "#about" },
  { label: "Skills",     href: "#skills" },
  { label: "Projects",   href: "#projects" },
  { label: "Education",  href: "#education" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact",    href: "#contact" },
];

export default function SidePanel() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <aside className="sticky top-0 h-screen flex flex-col justify-between py-24 px-8 overflow-hidden">
      {/* Top: name + nav */}
      <div>
        <p
          className="font-display font-bold text-lg mb-1 leading-tight"
          style={{ color: "var(--text-primary)" }}
        >
          {config.name}
        </p>
        <p
          className="font-mono text-xs mb-8 leading-snug"
          style={{ color: "var(--text-muted)" }}
        >
          {config.descriptor}
        </p>

        <nav className="space-y-2">
          {NAV_LINKS.map(({ label, href }) => {
            const id = href.slice(1);
            const active = activeSection === id;
            return (
              <a
                key={label}
                href={href}
                className="flex items-center gap-3 group py-1 transition-colors duration-150"
              >
                {/* Dot + line indicator */}
                <span className="relative flex items-center">
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all duration-200"
                    style={{
                      background: active ? "var(--accent)" : "var(--text-muted)",
                      transform: active ? "scale(1.3)" : "scale(1)",
                    }}
                  />
                </span>
                <span
                  className="font-body text-sm transition-colors duration-150"
                  style={{ color: active ? "var(--text-primary)" : "var(--text-muted)" }}
                >
                  {label}
                </span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Middle: Currently Building badge */}
      <div
        className="rounded-lg border px-4 py-3"
        style={{ background: "var(--bg-secondary)", borderColor: "var(--border)" }}
      >
        <div className="flex items-center gap-2 mb-1">
          {/* Pulsing dot */}
          <span className="relative flex h-2 w-2">
            <span
              className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
              style={{ background: "var(--accent)" }}
            />
            <span
              className="relative inline-flex rounded-full h-2 w-2"
              style={{ background: "var(--accent)" }}
            />
          </span>
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--accent)" }}>
            Building
          </span>
        </div>
        <p className="font-mono text-xs leading-snug" style={{ color: "var(--text-secondary)" }}>
          {config.currentlyBuilding}
        </p>
      </div>

      {/* Bottom: social icons */}
      <div className="flex gap-4">
        {[
          { href: config.social.github,     Icon: IconGithub,   label: "GitHub" },
          { href: config.social.linkedin, Icon: IconLinkedin, label: "LinkedIn" },
          { href: config.social.twitter,  Icon: IconTwitter,  label: "Twitter" },
          { href: `mailto:${config.email}`, Icon: IconMail,   label: "Email" },
        ].map(({ href, Icon, label }) => (
          <a
            key={label}
            href={href}
            target={label !== "Email" ? "_blank" : undefined}
            rel="noopener noreferrer"
            aria-label={label}
            className="transition-all duration-150"
            style={{ color: "var(--text-muted)" }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color = "var(--accent-light)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color = "var(--text-muted)")
            }
          >
            <Icon size={17} />
          </a>
        ))}
      </div>
    </aside>
  );
}
