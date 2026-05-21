import { ContactHero } from "@/components/contact/contact-hero";
import { ContactInfo } from "@/components/contact/contact-info";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata = {
  title: "Contact — JPLC | Get In Touch",
  description:
    "Contact JPLC for partnership inquiries, training registrations, hospitality supply, and engineering services. Based at DMCC Coffee Centre, Dubai.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />

      {/* ── CONTACT SPLIT LAYOUT ── */}
      <section className="bg-[#F5E6D3] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-5 gap-8 items-start">
            <div className="lg:col-span-2">
              <ContactInfo />
            </div>
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── PARTNERSHIP CTA STRIP ── */}
      <section className="bg-[#421513] relative overflow-hidden">
        {/* Grid texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(245,230,211,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,230,211,0.5) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div>
            <p className="text-[#F8921D] text-xs font-mono tracking-[0.3em] uppercase mb-3">
              Build With JPLC
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl text-[#F5E6D3] leading-snug max-w-lg">
              Ready to build together?
            </h2>
            <p className="text-[#9B7060] text-base mt-3 max-w-md">
              JPLC partners with hospitality groups, coffee brands, distributors,
              and enterprise operators.
            </p>
          </div>
          <a
            href="#"
            className="flex-shrink-0 inline-flex items-center gap-2.5 border border-[#F8921D]/40 text-[#F8921D] text-xs font-medium tracking-widest uppercase px-7 py-4 rounded-sm hover:bg-[#F8921D] hover:text-white hover:border-[#F8921D] transition-all duration-300"
          >
            Explore Partnership Opportunities
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M2 7h10M8 3l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </section>
    </main>
  );
}
