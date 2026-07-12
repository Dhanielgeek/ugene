import logo from "../assets/images/logo.png";

export default function Footer() {
  return (
    <footer className="bg-wine-950 text-cream-100/70">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <img src={logo} alt="U-Gene Aesthetics" className="h-12 w-auto brightness-0 invert opacity-90" />
          <p className="mt-5 text-[13.5px] leading-relaxed max-w-[220px]">
            Spa, massage and aesthetic body treatments in the heart of Lekki, Lagos.
          </p>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.18em] uppercase text-cream-100/45 mb-4">Explore</p>
          <ul className="space-y-2.5 text-[14px]">
            <li><a href="#services" className="hover:text-gold-300 transition-colors">Services</a></li>
            <li><a href="#about" className="hover:text-gold-300 transition-colors">About</a></li>
            <li><a href="#gallery" className="hover:text-gold-300 transition-colors">Gallery</a></li>
            <li><a href="#location" className="hover:text-gold-300 transition-colors">Visit</a></li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.18em] uppercase text-cream-100/45 mb-4">Contact</p>
          <ul className="space-y-2.5 text-[14px]">
            <li>+234 800 000 0000</li>
            <li>hello@ugeneaesthetics.com</li>
            <li>Mon &ndash; Sat, 9am &ndash; 7pm</li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.18em] uppercase text-cream-100/45 mb-4">Visit</p>
          <p className="text-[14px] leading-relaxed">
            6b Ogbunike St., Lekki Peninsula,
            <br /> Schema Lekki, Lagos State, Nigeria
          </p>
        </div>
      </div>

      <div className="border-t border-cream-100/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-cream-100/45">
          <p>&copy; {new Date().getFullYear()} U-Gene Aesthetics. All rights reserved.</p>
          <p>Designed with care in Lagos.</p>
        </div>
      </div>
    </footer>
  );
}
