"use client";

import { motion } from "framer-motion";
import { ArrowDown, ExternalLink } from "lucide-react";
import { config } from "@/data/config";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut", delay },
});

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex items-center justify-center min-h-screen overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Gradient orbs */}
      <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute rounded-full animate-orb-drift-1"
          style={{
            width: "600px",
            height: "600px",
            top: "-10%",
            left: "-5%",
            background: "radial-gradient(circle, rgba(99,102,241,0.5) 0%, transparent 70%)",
            filter: "blur(120px)",
            opacity: 0.45,
          }}
        />
        <div
          className="absolute rounded-full animate-orb-drift-2"
          style={{
            width: "500px",
            height: "500px",
            bottom: "5%",
            right: "-5%",
            background: "radial-gradient(circle, rgba(139,92,246,0.45) 0%, transparent 70%)",
            filter: "blur(120px)",
            opacity: 0.4,
          }}
        />
        <div
          className="absolute rounded-full animate-orb-drift-3"
          style={{
            width: "400px",
            height: "400px",
            top: "40%",
            left: "55%",
            background: "radial-gradient(circle, rgba(67,56,202,0.35) 0%, transparent 70%)",
            filter: "blur(100px)",
            opacity: 0.35,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[800px] w-full mx-auto px-6 lg:px-8 text-left">
        {/* Label */}
        <motion.p
          {...fadeUp(0.2)}
          className="font-mono text-sm tracking-widest uppercase mb-4"
          style={{ color: "var(--text-secondary)" }}
        >
          Hey, I&apos;m
        </motion.p>

        {/* Name */}
        <motion.h1
          {...fadeUp(0.4)}
          className="font-display font-bold leading-tight mb-4"
          style={{
            fontSize: "clamp(3rem, 8vw, 5.5rem)",
            color: "var(--text-primary)",
          }}
        >
          {config.name}.
        </motion.h1>

        {/* Tagline */}
        <motion.p
          {...fadeUp(0.6)}
          className="font-display font-medium mb-4"
          style={{
            fontSize: "clamp(1.25rem, 3vw, 1.75rem)",
            color: "var(--accent-light)",
          }}
        >
          {config.tagline}
        </motion.p>

        {/* Descriptor */}
        <motion.p
          {...fadeUp(0.8)}
          className="font-body text-base leading-relaxed mb-10 max-w-[560px]"
          style={{ color: "var(--text-secondary)" }}
        >
          {config.descriptor}
        </motion.p>

        {/* CTAs */}
        <motion.div {...fadeUp(1.0)} className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body font-medium text-sm transition-all duration-150 hover:scale-[1.03] active:scale-[0.98]"
            style={{
              background: "var(--accent)",
              color: "#fff",
            }}
          >
            View Projects
            <ArrowDown size={15} />
          </a>

          <a
            href={config.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body font-medium text-sm border transition-all duration-150 hover:scale-[1.03] active:scale-[0.98]"
            style={{
              background: "transparent",
              color: "var(--text-primary)",
              borderColor: "var(--border-hover)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--accent)";
              (e.currentTarget as HTMLAnchorElement).style.color = "var(--accent-light)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--border-hover)";
              (e.currentTarget as HTMLAnchorElement).style.color = "var(--text-primary)";
            }}
          >
            Download Resume
            <ExternalLink size={14} />
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="mt-20 flex flex-col items-start gap-2"
        >
          <span
            className="font-mono text-xs tracking-widest uppercase"
            style={{ color: "var(--text-muted)" }}
          >
            scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ArrowDown size={16} style={{ color: "var(--text-muted)" }} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
