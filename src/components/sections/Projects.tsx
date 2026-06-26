"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { IconGithub } from "@/components/ui/SocialIcons";
import Image from "next/image";
import { projects } from "@/data/projects";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import TechTag from "@/components/ui/TechTag";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: "easeOut", delay },
  viewport: { once: true, margin: "-100px" },
});

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const secondary = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 px-6 lg:px-8 max-w-4xl mx-auto">
      <SectionHeading>Projects</SectionHeading>

      {/* Featured project */}
      {featured && (
        <motion.div
          {...fadeUp(0.1)}
          className="rounded-2xl border overflow-hidden mb-10 group"
          style={{ background: "var(--bg-secondary)", borderColor: "var(--border)" }}
        >
          {/* Browser chrome + image */}
          <div
            className="relative border-b"
            style={{ background: "var(--bg-tertiary)", borderColor: "var(--border)" }}
          >
            {/* Dots */}
            <div className="flex items-center gap-1.5 px-4 py-3">
              <span className="w-3 h-3 rounded-full bg-red-500/60" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <span className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>

            {/* Screenshot or placeholder */}
            <div className="relative w-full" style={{ minHeight: "220px" }}>
              {featured.image ? (
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover object-top"
                />
              ) : (
                <div
                  className="w-full flex items-center justify-center"
                  style={{
                    height: "220px",
                    background: "linear-gradient(135deg, var(--bg-tertiary), var(--bg-secondary))",
                  }}
                >
                  <span className="font-mono text-sm" style={{ color: "var(--text-muted)" }}>
                    screenshot coming soon
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="p-6 lg:p-8">
            <p
              className="font-mono text-xs tracking-widest uppercase mb-2"
              style={{ color: "var(--accent)" }}
            >
              Featured Project
            </p>
            <h3
              className="font-display font-semibold text-xl mb-1"
              style={{ color: "var(--text-primary)" }}
            >
              {featured.title}
            </h3>
            {featured.metric && (
              <span
                className="inline-block mb-3 px-2 py-0.5 rounded text-xs font-mono border"
                style={{
                  background: "rgba(99,102,241,0.1)",
                  color: "var(--accent-light)",
                  borderColor: "rgba(99,102,241,0.2)",
                }}
              >
                {featured.metric}
              </span>
            )}
            <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--text-secondary)" }}>
              {featured.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {featured.tech.map((t) => (
                <TechTag key={t} label={t} />
              ))}
            </div>

            <div className="flex gap-4">
              {featured.live && (
                <a
                  href={featured.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 hover:scale-[1.03]"
                  style={{ background: "var(--accent)", color: "#fff" }}
                >
                  <ExternalLink size={14} /> Live Demo
                </a>
              )}
              <a
                href={featured.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-150 hover:scale-[1.03]"
                style={{
                  background: "transparent",
                  color: "var(--text-primary)",
                  borderColor: "var(--border-hover)",
                }}
              >
                <IconGithub size={14} /> GitHub
              </a>
            </div>
          </div>
        </motion.div>
      )}

      {/* Secondary project grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {secondary.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 * i }}
            viewport={{ once: true, margin: "-80px" }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>

      {/* View all link */}
      <motion.div {...fadeUp(0.4)} className="mt-10 text-center">
        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-mono transition-colors duration-150"
          style={{ color: "var(--text-muted)" }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLAnchorElement).style.color = "var(--accent-light)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLAnchorElement).style.color = "var(--text-muted)")
          }
        >
          View all projects on GitHub →
        </a>
      </motion.div>
    </section>
  );
}
