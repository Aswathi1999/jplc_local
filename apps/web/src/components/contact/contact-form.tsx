"use client";

import { useState } from "react";
import { motion, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: "easeOut" },
  },
};

interface FormState {
  name: string;
  company: string;
  email: string;
  inquiryType: string;
  message: string;
}

const inputClass =
  "w-full bg-white/60 border border-[#421513]/15 rounded-sm px-4 py-3 text-sm text-[#421513] placeholder:text-[#9B7060] focus:outline-none focus:border-[#F8921D] focus:ring-1 focus:ring-[#F8921D]/30 transition-colors duration-200";

const labelClass =
  "text-[#421513] text-xs font-medium tracking-widest uppercase mb-2 block";

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    company: "",
    email: "",
    inquiryType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-white/50 backdrop-blur-sm border border-[#421513]/10 rounded-sm p-8 lg:p-10 flex flex-col items-center justify-center text-center min-h-[480px]"
      >
        {/* Checkmark circle */}
        <div className="w-16 h-16 rounded-full bg-[#F8921D]/10 border border-[#F8921D]/30 flex items-center justify-center mb-6">
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 14l6 6 10-12"
              stroke="#F8921D"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h3 className="font-serif text-3xl text-[#421513] mb-3">
          Message Sent
        </h3>
        <p className="text-[#9B7060] text-base leading-relaxed max-w-sm">
          Thank you for reaching out. A member of the JPLC team will be in
          touch within one business day.
        </p>

        <button
          onClick={() => {
            setSubmitted(false);
            setForm({
              name: "",
              company: "",
              email: "",
              inquiryType: "",
              message: "",
            });
          }}
          className="mt-8 text-[#F8921D] text-xs font-mono tracking-widest uppercase hover:text-[#421513] transition-colors duration-200"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="bg-white/50 backdrop-blur-sm border border-[#421513]/10 rounded-sm p-8 lg:p-10"
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className="space-y-5">
          {/* Row 1: Name + Company */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className={labelClass}>
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your full name"
                value={form.name}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="company" className={labelClass}>
                Company / Organisation
              </label>
              <input
                id="company"
                name="company"
                type="text"
                autoComplete="organization"
                placeholder="Your company"
                value={form.company}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>

          {/* Row 2: Email */}
          <div>
            <label htmlFor="email" className={labelClass}>
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="your@email.com"
              value={form.email}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          {/* Row 3: Inquiry Type */}
          <div>
            <label htmlFor="inquiryType" className={labelClass}>
              Inquiry Type
            </label>
            <select
              id="inquiryType"
              name="inquiryType"
              required
              value={form.inquiryType}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="" disabled>
                Select inquiry type...
              </option>
              <option value="partnership">Partnership</option>
              <option value="training">Training &amp; Education</option>
              <option value="hospitality">Hospitality Supply</option>
              <option value="engineering">Engineering &amp; Technical</option>
              <option value="general">General Enquiry</option>
            </select>
          </div>

          {/* Row 4: Message */}
          <div>
            <label htmlFor="message" className={labelClass}>
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Tell us about your inquiry..."
              value={form.message}
              onChange={handleChange}
              className={`${inputClass} resize-none`}
            />
          </div>

          {/* Submit button */}
          <motion.button
            type="submit"
            whileHover="hover"
            initial="rest"
            animate="rest"
            className="w-full bg-[#421513] text-[#F5E6D3] text-xs font-medium tracking-widest uppercase py-4 rounded-sm hover:bg-[#F8921D] transition-colors duration-300 flex items-center justify-center gap-2.5"
          >
            <span>Send Message</span>
            <motion.svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              variants={{
                rest: { x: 0 },
                hover: { x: 3 },
              }}
              transition={{ duration: 0.2 }}
              aria-hidden="true"
            >
              <path
                d="M2 7h10M8 3l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
}
