"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, ExternalLink } from "lucide-react";
import { IconGithub, IconLinkedin, IconTwitter, IconMail } from "@/components/ui/SocialIcons";
import { config } from "@/data/config";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: "easeOut", delay },
  viewport: { once: true, margin: "-100px" },
});

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(config.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Divider line */}
      <div className="mb-16 h-px" style={{ background: "var(--border)" }} />

      {/* Headline */}
      <motion.h2
        {...fadeUp(0.1)}
        className="font-display font-bold text-center mb-4"
        style={{
          fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
          color: "var(--text-primary)",
        }}
      >
        Let&apos;s build something together.
      </motion.h2>

      <motion.p
        {...fadeUp(0.2)}
        className="text-center text-base mb-10 max-w-md mx-auto"
        style={{ color: "var(--text-secondary)" }}
      >
        Open to SDE / Backend / Full-stack roles. Always up for a good problem — say hello.
      </motion.p>

      {/* Email copy button */}
      <motion.div {...fadeUp(0.3)} className="flex justify-center mb-10">
        <button
          onClick={copyEmail}
          className="group flex items-center gap-3 px-6 py-3 rounded-xl border font-mono text-sm transition-all duration-200 hover:scale-[1.02]"
          style={{
            background: "var(--bg-secondary)",
            borderColor: copied ? "var(--accent)" : "var(--border)",
            color: copied ? "var(--accent-light)" : "var(--text-primary)",
          }}
        >
          <IconMail size={15} style={{ color: "var(--accent)" }} />
          {config.email}
          {copied ? (
            <Check size={14} style={{ color: "var(--green)" }} />
          ) : (
            <Copy
              size={14}
              className="transition-opacity duration-150 opacity-40 group-hover:opacity-100"
            />
          )}
        </button>
      </motion.div>

      {/* Social links */}
      <motion.div {...fadeUp(0.4)} className="flex justify-center gap-5 mb-16">
        {[
          { href: config.social.github,   icon: IconGithub,   label: "GitHub" },
          { href: config.social.linkedin, icon: IconLinkedin, label: "LinkedIn" },
          { href: config.social.twitter,  icon: IconTwitter,  label: "Twitter" },
          { href: config.resumeUrl,       icon: ExternalLink, label: "Resume" },
        ].map(({ href, icon: Icon, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex items-center gap-1.5 text-xs font-mono transition-all duration-150"
            style={{ color: "var(--text-muted)" }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color = "var(--accent-light)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color = "var(--text-muted)")
            }
          >
            <Icon size={16} />
            {label}
          </a>
        ))}
      </motion.div>

      {/* Footer */}
      <motion.p
        {...fadeUp(0.5)}
        className="text-center font-mono text-xs"
        style={{ color: "var(--text-muted)" }}
      >
        Built by {config.name} · Designed with intention · © {new Date().getFullYear()}
      </motion.p>
    </section>
  );
}
