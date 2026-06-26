"use client";

import { useState } from "react";
import Image from "next/image";
import type { Skill } from "@/data/skills";

export default function SkillLogo({ skill }: { skill: Skill }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="flex flex-col items-center gap-2 group cursor-default"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="relative w-10 h-10 flex items-center justify-center rounded-lg p-1.5 border transition-all duration-200"
        style={{
          background: hovered ? "var(--bg-tertiary)" : "transparent",
          borderColor: hovered ? "var(--border-hover)" : "var(--border)",
        }}
      >
        <Image
          src={skill.icon}
          alt={skill.name}
          width={28}
          height={28}
          className="w-7 h-7 object-contain transition-all duration-200"
          style={{
            filter: "none",
          }}
          unoptimized
        />
      </div>
      <span
        className="font-mono text-[10px] tracking-wide text-center transition-colors duration-200"
        style={{ color: hovered ? "var(--accent-light)" : "var(--text-muted)" }}
      >
        {skill.name}
      </span>
    </div>
  );
}
