import { useState, type FormEvent } from "react";
import Reveal from "./Reveal";
import { IconMail, IconPhone, IconInstagram, IconWhatsapp } from "./icons";

const SERVICE_OPTIONS = [
  "Head & Shoulder Massage",
  "Body Scrub Treatment",
  "Hot Stone Therapy",
  "Body Massage",
  "Breast Enhancement",
  "Labiaplasty",
  "Vaginoplasty",
  "Not sure yet — I'd like advice",
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="relative bg-cream-100 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-[0.9fr_1.1fr] gap-16">
        <Reveal>
          <span className="inline-flex items-center gap-2 text-[12px] tracking-[0.22em] uppercase text-wine-700 font-medium">
            <span className="h-px w-8 bg-gold-400" />
            Book a Consultation
          </span>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl text-wine-950 leading-tight">
            Let&rsquo;s talk about what your body needs.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-ink-900/65 max-w-md">
            Send us a few details and our team will reach out to confirm
            your appointment and answer any questions — every enquiry is
            handled in strict confidence.
          </p>

          <div className="mt-10 space-y-5">
            <a href="mailto:hello@ugeneaesthetics.com" className="flex items-center gap-3 text-[14.5px] text-ink-900/75 hover:text-wine-700 transition-colors">
              <IconMail className="h-5 w-5 text-wine-700" /> hello@ugeneaesthetics.com
            </a>
            <a href="tel:+2348000000000" className="flex items-center gap-3 text-[14.5px] text-ink-900/75 hover:text-wine-700 transition-colors">
              <IconPhone className="h-5 w-5 text-wine-700" /> +234 800 000 0000
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a
              href="#"
              aria-label="Instagram"
              className="h-11 w-11 rounded-full border border-wine-800/15 flex items-center justify-center text-wine-800 hover:bg-wine-800 hover:text-cream-50 hover:border-wine-800 transition-colors duration-300"
            >
              <IconInstagram className="h-5 w-5" />
            </a>
            <a
              href="#"
              aria-label="WhatsApp"
              className="h-11 w-11 rounded-full border border-wine-800/15 flex items-center justify-center text-wine-800 hover:bg-wine-800 hover:text-cream-50 hover:border-wine-800 transition-colors duration-300"
            >
              <IconWhatsapp className="h-5 w-5" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          {submitted ? (
            <div className="rounded-3xl bg-wine-950 text-cream-100 p-10 sm:p-14 h-full flex flex-col justify-center">
              <p className="font-display text-3xl">Thank you.</p>
              <p className="mt-4 text-cream-100/75 text-[15px] leading-relaxed max-w-sm">
                Your enquiry has been received. A member of our team will
                contact you shortly to confirm your appointment.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="rounded-3xl bg-cream-50 border border-wine-800/8 p-8 sm:p-10 space-y-6 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-6">
                <Field label="Full name" name="name" type="text" placeholder="Your name" required />
                <Field label="Phone number" name="phone" type="tel" placeholder="080X XXX XXXX" required />
              </div>

              <Field label="Email address" name="email" type="email" placeholder="you@email.com" required />

              <label className="block">
                <span className="text-[11px] tracking-[0.14em] uppercase text-ink-900/55">Service of interest</span>
                <select
                  name="service"
                  required
                  defaultValue=""
                  className="mt-2 w-full rounded-xl border border-wine-800/15 bg-transparent px-4 py-3 text-[14.5px] text-ink-900 focus:outline-none focus:border-wine-600 transition-colors"
                >
                  <option value="" disabled>Select a service</option>
                  {SERVICE_OPTIONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-[11px] tracking-[0.14em] uppercase text-ink-900/55">Message (optional)</span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us a little about what you're looking for..."
                  className="mt-2 w-full rounded-xl border border-wine-800/15 bg-transparent px-4 py-3 text-[14.5px] text-ink-900 placeholder:text-ink-900/35 focus:outline-none focus:border-wine-600 transition-colors resize-none"
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center gap-3 rounded-full bg-wine-800 text-cream-50 px-8 py-4 text-[13px] tracking-[0.08em] uppercase hover:bg-wine-700 transition-all duration-300 hover:gap-4"
              >
                Send Enquiry <span aria-hidden>&rarr;</span>
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-[11px] tracking-[0.14em] uppercase text-ink-900/55">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-wine-800/15 bg-transparent px-4 py-3 text-[14.5px] text-ink-900 placeholder:text-ink-900/35 focus:outline-none focus:border-wine-600 transition-colors"
      />
    </label>
  );
}
