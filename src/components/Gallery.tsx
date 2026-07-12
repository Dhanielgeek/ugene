import portrait from "../assets/images/portrait.jpg";
import hotStone from "../assets/images/hot-stone.jpg";
import Reveal from "./Reveal";

const words = ["Spa", "Massage", "Body Contouring", "Aesthetics", "Wellness", "Discretion"];

export default function Gallery() {
  return (
    <section id="gallery" className="relative bg-cream-100 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="max-w-xl">
          <span className="inline-flex items-center gap-2 text-[12px] tracking-[0.22em] uppercase text-wine-700 font-medium">
            <span className="h-px w-8 bg-gold-400" />
            Inside U-Gene
          </span>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl text-wine-950 leading-tight">
            A room built for stillness.
          </h2>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-5 gap-5">
          <Reveal className="md:col-span-3">
            <div className="group relative overflow-hidden rounded-3xl h-[420px] sm:h-[520px]">
              <img
                src={portrait}
                alt="Client in the treatment room at U-Gene Aesthetics"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wine-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <p className="absolute bottom-6 left-6 font-display text-cream-50 text-lg opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                Consultation &amp; treatment suite
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="md:col-span-2">
            <div className="group relative overflow-hidden rounded-3xl h-[420px] sm:h-[520px]">
              <img
                src={hotStone}
                alt="Hot stone massage therapy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wine-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <p className="absolute bottom-6 left-6 font-display text-cream-50 text-lg opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                Hot stone therapy
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Marquee band */}
      <div className="mt-20 border-y border-wine-800/10 py-6 overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[...words, ...words, ...words].map((w, i) => (
            <span
              key={i}
              className="flex items-center font-display text-2xl sm:text-3xl text-wine-800/25 px-8 whitespace-nowrap"
            >
              {w}
              <span className="ml-8 text-gold-400/60">&#10022;</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
