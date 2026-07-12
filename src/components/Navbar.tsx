import { useEffect, useState } from "react";
import logo from "../assets/images/logo.png";

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#location" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream-50/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(74,14,36,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 flex items-center justify-between h-20">
        <a href="#top" className="flex items-center gap-2 shrink-0">
          <img src={logo} alt="U-Gene Aesthetics" className="h-11 w-auto" />
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] tracking-[0.12em] uppercase font-medium text-wine-900/80 hover:text-wine-700 transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-wine-800 text-cream-50 text-[13px] tracking-wide px-6 py-2.5 hover:bg-wine-700 transition-colors duration-300"
        >
          Book a Consultation
        </a>

        <button
          aria-label="Toggle menu"
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`h-px w-6 bg-wine-900 transition-all duration-300 ${open ? "rotate-45 translate-y-[3px]" : ""}`} />
          <span className={`h-px w-6 bg-wine-900 transition-all duration-300 ${open ? "-rotate-45 -translate-y-[3px]" : ""}`} />
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-400 bg-cream-50/95 backdrop-blur-md ${
          open ? "max-h-96 border-t border-wine-800/10" : "max-h-0"
        }`}
      >
        <div className="flex flex-col px-6 py-4 gap-4">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm tracking-wide uppercase text-wine-900/80"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="inline-flex justify-center rounded-full bg-wine-800 text-cream-50 text-sm px-6 py-3 mt-1"
          >
            Book a Consultation
          </a>
        </div>
      </div>
    </header>
  );
}
