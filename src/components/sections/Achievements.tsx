"use client";

import { motion } from "framer-motion";
import { achievements } from "@/data/achievements";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6 lg:px-8 max-w-4xl mx-auto">
      <SectionHeading>Achievements</SectionHeading>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {achievements.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 * i }}
            viewport={{ once: true, margin: "-80px" }}
          >
            {item.link ? (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl border p-5 h-full transition-all duration-200 group"
                style={{ background: "var(--bg-secondary)", borderColor: "var(--border)" }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "var(--border-hover)";
                  el.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "var(--border)";
                  el.style.transform = "translateY(0)";
                }}
              >
                <AchievementContent item={item} />
              </a>
            ) : (
              <div
                className="rounded-xl border p-5 h-full"
                style={{ background: "var(--bg-secondary)", borderColor: "var(--border)" }}
              >
                <AchievementContent item={item} />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function AchievementContent({ item }: { item: (typeof achievements)[number] }) {
  return (
    <>
      <div className="text-2xl mb-3">{item.icon}</div>
      <h4
        className="font-display font-semibold text-sm mb-2"
        style={{ color: "var(--text-primary)" }}
      >
        {item.title}
      </h4>
      <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
        {item.description}
      </p>
    </>
  );
}
