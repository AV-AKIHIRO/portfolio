"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";
import SkillLogo from "@/components/ui/SkillLogo";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: "easeOut", delay },
  viewport: { once: true, margin: "-100px" },
});

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 lg:px-8 max-w-4xl mx-auto">
      <SectionHeading>Skills</SectionHeading>

      <div className="space-y-12">
        {skillGroups.map((group, groupIndex) => (
          <motion.div key={group.label} {...fadeUp(0.1 * groupIndex)}>
            {/* Group label */}
            <p
              className="font-mono text-xs tracking-widest uppercase mb-5"
              style={{ color: "var(--text-muted)" }}
            >
              {group.label}
            </p>

            {/* Logo grid */}
            <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4">
              {group.skills.map((skill, skillIndex) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.3,
                    ease: "easeOut",
                    delay: 0.05 * skillIndex + 0.1 * groupIndex,
                  }}
                  viewport={{ once: true, margin: "-80px" }}
                >
                  <SkillLogo skill={skill} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom note */}
      <motion.p
        {...fadeUp(0.5)}
        className="mt-12 text-sm"
        style={{ color: "var(--text-muted)" }}
      >
        Hover a logo to reveal it — and yes, I actually use all of these.
      </motion.p>
    </section>
  );
}
