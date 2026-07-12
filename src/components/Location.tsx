import Reveal from "./Reveal";
import { IconPin, IconClock, IconPhone } from "./icons";

const ADDRESS = "6b Ogbunike St., Lekki Peninsula, Schema Lekki, Lagos State, Nigeria";
const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`;

export default function Location() {
  return (
    <section id="location" className="relative bg-cream-100 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="max-w-xl">
          <span className="inline-flex items-center gap-2 text-[12px] tracking-[0.22em] uppercase text-wine-700 font-medium">
            <span className="h-px w-8 bg-gold-400" />
            Find Us
          </span>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl text-wine-950 leading-tight">
            Tucked into Lekki Peninsula.
          </h2>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-[1fr_1.3fr] gap-6 items-stretch">
          <Reveal className="order-2 lg:order-1">
            <div className="h-full rounded-3xl bg-wine-950 text-cream-100 p-9 sm:p-11 flex flex-col justify-between">
              <div className="space-y-8">
                <div className="flex gap-4">
                  <IconPin className="h-6 w-6 shrink-0 text-gold-300 mt-0.5" />
                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-cream-100/50">Address</p>
                    <p className="mt-1.5 text-[15px] leading-relaxed">
                      6b Ogbunike St., Lekki Peninsula,
                      <br /> Schema Lekki, Lagos State, Nigeria
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <IconClock className="h-6 w-6 shrink-0 text-gold-300 mt-0.5" />
                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-cream-100/50">Hours</p>
                    <p className="mt-1.5 text-[15px] leading-relaxed">
                      Mon &ndash; Sat: 9:00am &ndash; 7:00pm
                      <br /> Sunday: By appointment
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <IconPhone className="h-6 w-6 shrink-0 text-gold-300 mt-0.5" />
                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-cream-100/50">Booking Line</p>
                    <p className="mt-1.5 text-[15px] leading-relaxed">+234 800 000 0000</p>
                  </div>
                </div>
              </div>

              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-10 inline-flex w-fit items-center gap-3 text-[13px] tracking-[0.08em] uppercase text-gold-300 border-b border-gold-300/50 pb-1 hover:border-gold-300 transition-colors"
              >
                Get Directions <span aria-hidden>&rarr;</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={120} className="order-1 lg:order-2">
            <div className="h-[360px] lg:h-full min-h-[360px] rounded-3xl overflow-hidden shadow-xl shadow-wine-950/10 border border-wine-800/10">
              <iframe
                title="U-Gene Aesthetics location map"
                src={MAP_SRC}
                className="h-full w-full grayscale-[15%] contrast-[1.02]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
