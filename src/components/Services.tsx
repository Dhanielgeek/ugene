import hotStone from "../assets/images/hot-stone.jpg";
import Reveal from "./Reveal";
import {
  IconHands,
  IconScrub,
  IconBody,
  IconPetal,
  IconContour,
  IconBloom,
  IconPlus,
} from "./icons";

const services = [
  {
    icon: IconHands,
    title: "Head & Shoulder Massage",
    desc: "Targeted release for tension carried in the neck, scalp and shoulders.",
  },
  {
    icon: IconScrub,
    title: "Body Scrub Treatment",
    desc: "Full-body exfoliation that leaves skin smooth, bright and renewed.",
  },
  {
    icon: IconBody,
    title: "Body Massage",
    desc: "A full therapeutic massage to ease muscle fatigue and restore circulation.",
  },
  {
    icon: IconPetal,
    title: "Breast Enhancement",
    desc: "Non-invasive shaping and firming consultations tailored to your goals.",
  },
  {
    icon: IconContour,
    title: "Labiaplasty",
    desc: "Discreet, precision aesthetic procedures performed with medical care.",
  },
  {
    icon: IconBloom,
    title: "Vaginoplasty",
    desc: "Confidential feminine rejuvenation guided by licensed practitioners.",
  },
  {
    icon: IconPlus,
    title: "Body Contouring",
    desc: "Sculpting treatments that refine shape and improve skin tone.",
  },
  {
    icon: IconPlus,
    title: "Facials & Skin Renewal",
    desc: "Deep-cleansing facials suited to your skin type and concerns.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-cream-100 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="max-w-xl">
          <span className="inline-flex items-center gap-2 text-[12px] tracking-[0.22em] uppercase text-wine-700 font-medium">
            <span className="h-px w-8 bg-gold-400" />
            What We Offer
          </span>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl text-wine-950 leading-tight">
            Treatments for the body, inside and out.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-ink-900/65">
            Every service is performed one client at a time, in a private
            room, by therapists and practitioners trained to your comfort
            and your goals.
          </p>
        </Reveal>

        {/* Featured treatment */}
        <Reveal delay={100} className="mt-14">
          <div className="grid lg:grid-cols-2 rounded-[2rem] overflow-hidden bg-wine-950 shadow-xl shadow-wine-950/15">
            <div className="relative h-72 lg:h-auto">
              <img
                src={hotStone}
                alt="Hot stone therapy treatment in progress"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wine-950/40 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-wine-950/10" />
            </div>
            <div className="p-10 sm:p-14 flex flex-col justify-center text-cream-100">
              <span className="text-[11px] tracking-[0.22em] uppercase text-gold-300">Signature Treatment</span>
              <h3 className="mt-4 font-display text-3xl sm:text-[2.5rem] leading-tight">
                Hot Stone Therapy
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-cream-100/75 max-w-md">
                Smooth, heated basalt stones are worked along the spine and
                shoulders to melt away deep-seated tension, improve
                circulation and settle the nervous system — our
                most-requested therapy for total-body reset.
              </p>
              <a
                href="#contact"
                className="mt-8 inline-flex w-fit items-center gap-3 text-[13px] tracking-[0.08em] uppercase text-gold-300 border-b border-gold-300/50 pb-1 hover:border-gold-300 transition-colors"
              >
                Reserve this treatment <span aria-hidden>&rarr;</span>
              </a>
            </div>
          </div>
        </Reveal>

        {/* Service grid */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 60}>
              <div className="group h-full rounded-2xl bg-cream-50 border border-wine-800/8 p-7 transition-all duration-300 hover:bg-wine-800 hover:-translate-y-1 hover:shadow-xl hover:shadow-wine-900/15">
                <s.icon className="h-9 w-9 text-wine-700 group-hover:text-blush-200 transition-colors duration-300" />
                <h4 className="mt-5 font-display text-lg text-wine-950 group-hover:text-cream-50 transition-colors duration-300">
                  {s.title}
                </h4>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink-900/60 group-hover:text-cream-100/75 transition-colors duration-300">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-10 text-center">
          <p className="text-[13.5px] text-ink-900/55">
            Don&rsquo;t see what you&rsquo;re looking for? &nbsp;
            <a href="#contact" className="text-wine-700 border-b border-wine-700/40 hover:border-wine-700">
              Ask us about a custom treatment plan.
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
