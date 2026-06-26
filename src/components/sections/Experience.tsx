"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { experience } from "@/data/experience";
import SectionHeading from "@/components/ui/SectionHeading";
import TechTag from "@/components/ui/TechTag";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: "easeOut", delay },
  viewport: { once: true, margin: "-100px" },
});

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 lg:px-8 max-w-4xl mx-auto">
      <SectionHeading>Experience</SectionHeading>

      <div className="relative">
        {/* Vertical timeline line */}
        <div
          className="absolute left-[7px] top-2 bottom-2 w-px"
          style={{ background: "var(--border)" }}
        />

        <div className="space-y-12">
          {experience.map((entry, i) => (
            <motion.div
              key={`${entry.company}-${i}`}
              {...fadeUp(0.1 * i)}
              className="relative pl-8"
            >
              {/* Timeline dot */}
              <div
                className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 transition-colors duration-200"
                style={{
                  background: i === 0 ? "var(--accent)" : "var(--bg-primary)",
                  borderColor: i === 0 ? "var(--accent)" : "var(--text-muted)",
                }}
              />

              {/* Date range */}
              <p
                className="font-mono text-xs mb-1.5"
                style={{ color: "var(--text-muted)" }}
              >
                {entry.period}
              </p>

              {/* Role + Company */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <h3
                  className="font-display font-semibold text-base"
                  style={{ color: "var(--text-primary)" }}
                >
                  {entry.role}
                </h3>
                <span style={{ color: "var(--text-muted)" }}>·</span>
                {entry.companyUrl ? (
                  <a
                    href={entry.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium transition-colors duration-150"
                    style={{ color: "var(--accent-light)" }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLAnchorElement).style.color = "var(--accent)")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLAnchorElement).style.color = "var(--accent-light)")
                    }
                  >
                    {entry.company}
                    <ExternalLink size={12} />
                  </a>
                ) : (
                  <span className="text-sm font-medium" style={{ color: "var(--accent-light)" }}>
                    {entry.company}
                  </span>
                )}
              </div>

              {/* Bullet points */}
              <ul className="space-y-2 mb-4">
                {entry.bullets.map((bullet, j) => (
                  <li
                    key={j}
                    className="flex gap-2 text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <span className="mt-2 flex-shrink-0 w-1 h-1 rounded-full" style={{ background: "var(--accent)" }} />
                    {bullet}
                  </li>
                ))}
              </ul>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-1.5">
                {entry.tech.map((t) => (
                  <TechTag key={t} label={t} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
