import Image from "next/image";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Training", href: "/training" },
  { label: "Contact", href: "/contact" },
  { label: "Partner With Us", href: "#partnership" },
];

const socialLinks = [
  { label: "LinkedIn", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "X", href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-[#421513]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Main columns */}
        <div className="py-14 grid grid-cols-1 sm:grid-cols-3 gap-10 lg:gap-16">

          {/* Brand */}
          <div>
            <div className="mb-5 inline-block bg-[#F5E6D3] px-3 py-1.5 rounded-sm">
              <Image
                src="/jplc_logo.png"
                alt="JPLC Holdings"
                width={160}
                height={64}
                className="h-11 w-auto object-contain"
              />
            </div>
            <p className="text-[#9B7060] text-sm leading-relaxed mb-6">
              Engineering the future of specialty coffee through integrated
              infrastructure, technology, and expertise.
            </p>
            <div className="flex items-center gap-5">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="text-[#9B7060] text-[11px] tracking-[0.2em] uppercase hover:text-[#F8921D] transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#F5E6D3] text-[10px] font-medium tracking-[0.3em] uppercase mb-6">
              Quick Links
            </h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#9B7060] text-sm hover:text-[#F8921D] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#F5E6D3] text-[10px] font-medium tracking-[0.3em] uppercase mb-6">
              Contact
            </h4>
            <div className="space-y-4">
              <p className="text-[#9B7060] text-sm leading-relaxed">
                DMCC Coffee Centre<br />
                Dubai, United Arab Emirates
              </p>
              <a
                href="mailto:hello@jplc.com"
                className="block text-[#9B7060] text-sm hover:text-[#F8921D] transition-colors"
              >
                hello@jplc.com
              </a>
              <p className="text-[#9B7060] text-sm">
                +971 4 XXX XXXX
              </p>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#F5E6D3]/8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#9B7060] text-xs">
            © 2026 JPLC Holdings. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[#9B7060] text-xs hover:text-[#F8921D] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-[#9B7060] text-xs hover:text-[#F8921D] transition-colors">
              Terms & Conditions
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
