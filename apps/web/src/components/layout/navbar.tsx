"use client";

import { useState } from "react";
import { useScroll } from "@/hooks/use-scroll";
import { NavbarLogo } from "./navbar-logo";
import { NavLink } from "./nav-link";
import { MobileNav } from "./mobile-nav";
import { navItems } from "@/constants/navigation";

export function Navbar() {
  const scrolled = useScroll(60);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-30 border-b backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? "bg-[#421513]/95 border-[#F5E6D3]/8 shadow-sm"
            : "bg-transparent border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div
            className={`flex items-center justify-between transition-all duration-300 ${
              scrolled ? "h-16" : "h-20"
            }`}
          >
            {/* Logo */}
            <NavbarLogo light={!scrolled} />

            {/* Desktop — all items right-aligned */}
            <div className="hidden lg:flex items-center gap-6 ml-auto">
              <nav
                className="flex items-center gap-8"
                aria-label="Main navigation"
              >
                {navItems.map((item) => (
                  <NavLink
                    key={item.href}
                    href={item.href}
                    label={item.label}
                    light={!scrolled}
                  />
                ))}
              </nav>

              <a
                href="/contact"
                className={`text-[13px] font-medium tracking-[0.12em] uppercase transition-colors ${
                  scrolled
                    ? "text-[#F5E6D3] hover:text-[#F8921D]"
                    : "text-[#F5E6D3] hover:text-[#F8921D]"
                }`}
              >
                Contact
              </a>
              <a
                href="#partnership"
                className="inline-flex items-center px-5 py-2.5 bg-[#F8921D] text-white text-[13px] font-medium tracking-[0.1em] uppercase rounded-sm hover:bg-[#E07B10] transition-colors"
              >
                Partner With Us
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden flex flex-col justify-center gap-[5px] w-10 h-10 -mr-2"
            >
              <span
                className={`w-6 h-px transition-colors ${
                  scrolled ? "bg-[#421513]" : "bg-[#F5E6D3]"
                }`}
              />
              <span
                className={`w-4 h-px transition-colors ${
                  scrolled ? "bg-[#421513]" : "bg-[#F5E6D3]"
                }`}
              />
              <span
                className={`w-6 h-px transition-colors ${
                  scrolled ? "bg-[#421513]" : "bg-[#F5E6D3]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
