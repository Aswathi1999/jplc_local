"use client";

import { motion, AnimatePresence } from "framer-motion";
import { navItems } from "@/constants/navigation";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#421513]/50 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm bg-[#421513] flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#F5E6D3]/8">
              <span className="font-serif text-xl text-[#F5E6D3]">JPLC</span>
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="w-10 h-10 flex items-center justify-center text-[#F5E6D3]/60 hover:text-[#F5E6D3] transition-colors"
              >
                <svg
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 px-6 py-6 overflow-y-auto">
              <ul className="space-y-0 divide-y divide-[#F5E6D3]/5">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.3 }}
                  >
                    <a
                      href={item.href}
                      onClick={onClose}
                      className="flex items-center gap-4 py-5 text-[#F5E6D3]/75 hover:text-[#F8921D] transition-colors group"
                    >
                      <span className="text-[#F8921D]/35 font-mono text-xs group-hover:text-[#F8921D]/70 transition-colors">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-medium text-lg leading-none">
                        {item.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            {/* CTA area */}
            <div className="px-6 py-6 border-t border-[#F5E6D3]/8 space-y-3">
              <a
                href="#partnership"
                onClick={onClose}
                className="flex items-center justify-center w-full px-6 py-3.5 bg-[#F8921D] text-white text-sm font-medium rounded-sm hover:bg-[#E07B10] transition-colors"
              >
                Partner With Us
              </a>
              <a
                href="/contact"
                className="flex items-center justify-center w-full px-6 py-3.5 border border-[#F5E6D3]/18 text-[#F5E6D3] text-sm font-medium rounded-sm hover:border-[#F8921D] hover:text-[#F8921D] transition-colors"
              >
                Contact
              </a>
            </div>

            {/* Social + copyright */}
            <div className="px-6 py-4 border-t border-[#F5E6D3]/5 flex items-center justify-between">
              <p className="text-[#9B7060] text-xs">© 2026 JPLC Holdings</p>
              <div className="flex items-center gap-4">
                {[
                  { label: "LinkedIn", href: "#" },
                  { label: "IG", href: "#" },
                  { label: "X", href: "#" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="text-[#9B7060] text-[10px] tracking-wider uppercase hover:text-[#F8921D] transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
