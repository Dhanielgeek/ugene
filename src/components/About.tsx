import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="relative bg-wine-950 text-cream-100 py-28 lg:py-36 overflow-hidden">
      {/* signature flowing line, echoing the profile motif in the mark */}
      <svg
        className="pointer-events-none absolute inset-y-0 right-0 h-full w-1/2 opacity-[0.14]"
        viewBox="0 0 400 600"
        fill="none"
        preserveAspectRatio="xMaxYMid slice"
      >
        <path
          d="M40 40C160 100 120 220 220 260C320 300 260 420 360 460C420 484 390 540 340 560"
          stroke="#DDC086"
          strokeWidth="1.4"
        />
        <path
          d="M90 20C220 70 170 200 270 240C360 276 300 400 400 440"
          stroke="#DDC086"
          strokeWidth="1"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-[0.9fr_1.1fr] gap-16">
        <Reveal>
          <span className="inline-flex items-center gap-2 text-[12px] tracking-[0.22em] uppercase text-gold-300 font-medium">
            <span className="h-px w-8 bg-gold-400" />
            Our Philosophy
          </span>
          <h2 className="mt-5 font-display text-4xl sm:text-[2.75rem] leading-tight">
            Care that treats you as a whole person — not a procedure.
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <div className="space-y-6 text-[15.5px] leading-relaxed text-cream-100/75">
            <p>
              U-Gene Aesthetics was founded on a simple belief: that
              wellness and aesthetic care belong together. A tense body
              rarely heals well, and a healed body carries itself
              differently — so every visit begins with the same
              unhurried attention, whether you&rsquo;ve come in for a
              massage or a more advanced procedure.
            </p>
            <p>
              Our therapists and practitioners are trained across
              therapeutic massage and feminine aesthetic medicine, working
              from a private, discreet space in Lekki designed for
              comfort from the moment you arrive.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-cream-100/15 pt-8 max-w-md">
            <div>
              <p className="font-display text-2xl text-gold-300">Private</p>
              <p className="text-[11px] tracking-wide uppercase text-cream-100/50 mt-1">
                One client, one room, one therapist
              </p>
            </div>
            <div>
              <p className="font-display text-2xl text-gold-300">Trained</p>
              <p className="text-[11px] tracking-wide uppercase text-cream-100/50 mt-1">
                Licensed practitioners &amp; therapists
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
