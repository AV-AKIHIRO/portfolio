"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

type Link = { label: string; href: string };

type Props = {
  open: boolean;
  onClose: () => void;
  links: Link[];
  activeSection: string;
};

export default function MobileMenu({ open, onClose, links, activeSection }: Props) {
  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center"
          style={{ background: "rgba(10,10,15,0.96)", backdropFilter: "blur(16px)" }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-6 p-2 rounded-md transition-colors duration-150"
            style={{ color: "var(--text-secondary)" }}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>

          {/* Links */}
          <nav className="flex flex-col items-center gap-6">
            {links.map(({ label, href }, i) => {
              const id = href.slice(1);
              return (
                <motion.a
                  key={label}
                  href={href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.3 }}
                  onClick={onClose}
                  className="font-display font-semibold transition-colors duration-150"
                  style={{
                    fontSize: "clamp(1.5rem, 5vw, 2rem)",
                    color: activeSection === id ? "var(--accent)" : "var(--text-primary)",
                  }}
                >
                  {label}
                </motion.a>
              );
            })}
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
