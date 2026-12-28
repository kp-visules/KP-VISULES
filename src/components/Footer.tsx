interface FooterProps {
  onOpenBooking: () => void;
}

export function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#050506]/60 backdrop-blur-xl">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-14 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <p className="font-display text-xl font-semibold text-white tracking-tight">
            KP Visuals
          </p>
          <p className="mt-1.5 text-sm text-white/50">
            Editorial film editing, kinetic motion design, and color finishing · Mumbai / London
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm text-white/55">
          <a href="#showreel" className="hover:text-white transition-colors">
            Showreel
          </a>
          <a href="#lyrical-edits" className="hover:text-white transition-colors">
            Lyrical Edits
          </a>
          <a href="#party-edits" className="hover:text-white transition-colors">
            Party Edits
          </a>
          <a href="#works" className="hover:text-white transition-colors">
            Selected Works
          </a>
          <a href="#craft" className="hover:text-white transition-colors">
            Craft Lab
          </a>
          <a href="#process" className="hover:text-white transition-colors">
            Process
          </a>
          <button
            type="button"
            onClick={onOpenBooking}
            className="text-white hover:text-white/75 transition-colors cursor-pointer border-b border-white/35 hover:border-white pb-0.5"
          >
            Book a Cut
          </button>
        </nav>
      </div>

      <div className="border-t border-white/8">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/45">
          <span>© 2026 KP Visuals Studio. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-white/75">
            <a
              href="tel:9625221755"
              className="hover:text-white transition-colors tabular-nums"
            >
              9625221755
            </a>
            <span aria-hidden="true" className="text-white/25 hidden sm:inline">·</span>
            <a
              href="mailto:kpvisuals001@gmail.com"
              className="hover:text-white transition-colors"
            >
              kpvisuals001@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
