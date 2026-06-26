"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { education } from "@/data/education";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 lg:px-8 max-w-4xl mx-auto">
      <SectionHeading>Education</SectionHeading>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
        viewport={{ once: true, margin: "-100px" }}
        className="rounded-xl border p-6 flex gap-5 items-start"
        style={{ background: "var(--bg-secondary)", borderColor: "var(--border)" }}
      >
        {/* Institute logo */}
        <div
          className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center border"
          style={{ background: "var(--bg-tertiary)", borderColor: "var(--border)" }}
        >
          {education.logo ? (
            <Image
              src={education.logo}
              alt={education.shortName}
              width={36}
              height={36}
              className="object-contain"
            />
          ) : (
            <span className="font-display font-bold text-base" style={{ color: "var(--accent)" }}>
              {education.shortName.slice(0, 2).toUpperCase()}
            </span>
          )}
        </div>

        <div className="flex-1">
          <h3
            className="font-display font-semibold text-base mb-0.5"
            style={{ color: "var(--text-primary)" }}
          >
            {education.shortName}
          </h3>
          <p className="text-sm mb-1" style={{ color: "var(--text-secondary)" }}>
            {education.degree}
          </p>
          <p className="font-mono text-xs mb-3" style={{ color: "var(--text-muted)" }}>
            CGPA: {education.cgpa} · Expected: {education.expected}
          </p>

          {/* Coursework chips */}
          <div className="flex flex-wrap gap-2">
            {education.coursework.map((course) => (
              <span
                key={course}
                className="px-2.5 py-0.5 rounded text-xs font-mono border"
                style={{
                  background: "var(--bg-tertiary)",
                  color: "var(--text-muted)",
                  borderColor: "var(--border)",
                }}
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
