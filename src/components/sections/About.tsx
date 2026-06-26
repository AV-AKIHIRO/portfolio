"use client";

import { motion } from "framer-motion";
import { MapPin, GraduationCap, Briefcase, Zap } from "lucide-react";
import Image from "next/image";
import { config } from "@/data/config";
import SectionHeading from "@/components/ui/SectionHeading";

const iconMap: Record<string, React.ElementType> = {
  MapPin,
  GraduationCap,
  Briefcase,
  Zap,
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: "easeOut", delay },
  viewport: { once: true, margin: "-100px" },
});

export default function About() {
  return (
    <section id="about" className="py-24 px-6 lg:px-8 max-w-4xl mx-auto">
      <SectionHeading>About</SectionHeading>

      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Photo — replace src with your actual photo */}
        <motion.div {...fadeUp(0.1)} className="flex-shrink-0 flex justify-center lg:justify-start w-full lg:w-auto">
          <div
            className="relative w-36 h-36 lg:w-44 lg:h-44 rounded-full overflow-hidden border-2 transition-all duration-300 group"
            style={{ borderColor: "var(--border)" }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLDivElement).style.borderColor = "var(--accent)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)")
            }
          >
            {/* Replace /images/photo.jpg with your actual photo */}
            <div
              className="w-full h-full flex items-center justify-center font-display font-bold text-4xl"
              style={{ background: "var(--bg-tertiary)", color: "var(--accent)" }}
            >
              {config.initials}
            </div>
            {/* Uncomment when you have a photo:
            <Image
              src="/images/photo.jpg"
              alt={config.name}
              fill
              className="object-cover"
              priority
            />
            */}
          </div>
        </motion.div>

        {/* Text content */}
        <div className="flex-1 space-y-5">
          {config.about.paragraphs.map((para, i) => (
            <motion.p
              key={i}
              {...fadeUp(0.15 * (i + 1))}
              className="text-base leading-relaxed"
              style={{ color: "var(--text-secondary)", lineHeight: "1.75" }}
            >
              {para}
            </motion.p>
          ))}

          {/* Quick-facts row */}
          <motion.div
            {...fadeUp(0.5)}
            className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {config.about.quickFacts.map((fact) => {
              const Icon = iconMap[fact.icon] ?? Zap;
              return (
                <div key={fact.text} className="flex items-start gap-2.5">
                  <Icon
                    size={15}
                    className="mt-0.5 flex-shrink-0"
                    style={{ color: "var(--accent)" }}
                  />
                  <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    {fact.text}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* GitHub activity graph */}
      <motion.div {...fadeUp(0.6)} className="mt-12">
        <p
          className="font-mono text-xs tracking-widest uppercase mb-4"
          style={{ color: "var(--text-muted)" }}
        >
          GitHub Activity
        </p>
        <div
          className="p-4 rounded-xl border overflow-x-auto"
          style={{ background: "var(--bg-secondary)", borderColor: "var(--border)" }}
        >
          {/* Replace `yourusername` in config.ts with your GitHub handle */}
          <Image
            src={`https://ghchart.rshah.org/6366f1/${config.githubUsername}`}
            alt={`${config.name}'s GitHub contributions`}
            width={800}
            height={112}
            className="w-full h-auto"
            unoptimized
          />
        </div>
      </motion.div>
    </section>
  );
}
