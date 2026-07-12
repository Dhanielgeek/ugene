import portrait from "../assets/images/portrait.jpg";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-cream-100 pt-32 pb-20 lg:pt-40 lg:pb-0">
      {/* ambient drifting blobs echoing the logo's silhouette colors */}
      <div className="pointer-events-none absolute -top-24 -left-32 h-96 w-96 rounded-full bg-blush-200/50 blur-3xl animate-drift" />
      <div className="pointer-events-none absolute top-40 right-0 h-80 w-80 rounded-full bg-rose-300/30 blur-3xl animate-drift-slow" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-[1.05fr_0.95fr] gap-16 items-center">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 text-[12px] tracking-[0.22em] uppercase text-wine-700 font-medium">
            <span className="h-px w-8 bg-gold-400" />
            Lekki, Lagos &middot; Spa &amp; Aesthetic Clinic
          </span>

          <h1 className="mt-6 font-display text-[2.75rem] leading-[1.06] sm:text-6xl lg:text-[4.2rem] text-wine-950">
            Where the body
            <br />
            is <em className="not-italic text-wine-600">restored</em>,
            <br />
            not just treated.
          </h1>

          <p className="mt-7 max-w-md text-[15.5px] leading-relaxed text-ink-900/70">
            U-Gene Aesthetics blends therapeutic massage with advanced
            body-contouring and feminine aesthetic care — delivered by
            trained hands, in a space built for quiet, unhurried healing.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-full bg-wine-800 text-cream-50 px-8 py-4 text-[13px] tracking-[0.08em] uppercase hover:bg-wine-700 transition-all duration-300 hover:gap-4 hover:shadow-lg hover:shadow-wine-800/20"
            >
              Book a Consultation
              <span aria-hidden>&rarr;</span>
            </a>
            <a
              href="#services"
              className="text-[13px] tracking-[0.08em] uppercase text-wine-900/70 border-b border-wine-900/30 pb-1 hover:text-wine-700 hover:border-wine-700 transition-colors"
            >
              View Services
            </a>
          </div>

          <dl className="mt-16 grid grid-cols-3 max-w-sm gap-6 border-t border-wine-800/10 pt-8">
            <div>
              <dt className="sr-only">Treatments</dt>
              <dd className="font-display text-2xl text-wine-800">10+</dd>
              <dd className="text-[11px] tracking-wide uppercase text-ink-900/50 mt-1">Treatments</dd>
            </div>
            <div>
              <dt className="sr-only">Discretion</dt>
              <dd className="font-display text-2xl text-wine-800">100%</dd>
              <dd className="text-[11px] tracking-wide uppercase text-ink-900/50 mt-1">Private care</dd>
            </div>
            <div>
              <dt className="sr-only">Location</dt>
              <dd className="font-display text-2xl text-wine-800">Lekki</dd>
              <dd className="text-[11px] tracking-wide uppercase text-ink-900/50 mt-1">Lagos, NG</dd>
            </div>
          </dl>
        </div>

        <div className="relative animate-fade-in lg:self-stretch">
          <div className="relative mx-auto max-w-sm lg:max-w-none lg:h-full">
            <div className="organic-1 overflow-hidden aspect-[4/5] lg:aspect-auto lg:h-[560px] shadow-2xl shadow-wine-950/20">
              <img
                src={portrait}
                alt="Client relaxing during a treatment at U-Gene Aesthetics"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 h-28 w-28 rounded-full border border-gold-400/70 hidden sm:block" />
            <div className="absolute -top-5 -right-5 h-16 w-16 organic-2 bg-wine-700/90 hidden sm:flex items-center justify-center text-cream-50 text-center px-3">
              <span className="font-display text-[11px] leading-tight">By appointment only</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
