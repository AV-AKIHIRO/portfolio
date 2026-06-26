"use client";

import { ExternalLink } from "lucide-react";
import { IconGithub } from "@/components/ui/SocialIcons";
import Image from "next/image";
import type { Project } from "@/data/projects";
import TechTag from "./TechTag";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      className="relative rounded-xl border overflow-hidden transition-all duration-200 group"
      style={{
        background: "var(--bg-secondary)",
        borderColor: "var(--border)",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.transform = "translateY(-4px)";
        el.style.borderColor = "var(--border-hover)";
        el.style.boxShadow = "0 12px 40px rgba(99,102,241,0.12)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.transform = "translateY(0)";
        el.style.borderColor = "var(--border)";
        el.style.boxShadow = "none";
      }}
    >
      {/* Sliding left border */}
      <div
        className="absolute left-0 top-0 bottom-0 w-0.5 origin-top scale-y-0 transition-transform duration-200 group-hover:scale-y-100"
        style={{ background: "var(--accent)" }}
      />

      <div className="p-5 flex flex-col gap-3 h-full">
        {/* Title */}
        <h4
          className="font-display font-semibold text-base"
          style={{ color: "var(--text-primary)" }}
        >
          {project.title}
        </h4>

        {/* Metric badge */}
        {project.metric && (
          <span
            className="inline-block self-start px-2 py-0.5 rounded text-xs font-mono border"
            style={{
              background: "rgba(99,102,241,0.1)",
              color: "var(--accent-light)",
              borderColor: "rgba(99,102,241,0.2)",
            }}
          >
            {project.metric}
          </span>
        )}

        {/* Description */}
        <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--text-secondary)" }}>
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <TechTag key={t} label={t} />
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3 pt-1">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-mono transition-colors duration-150"
            style={{ color: "var(--text-muted)" }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color = "var(--accent-light)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color = "var(--text-muted)")
            }
          >
            <IconGithub size={13} /> GitHub
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono transition-colors duration-150"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color = "var(--accent-light)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.color = "var(--text-muted)")
              }
            >
              <ExternalLink size={13} /> Live
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
