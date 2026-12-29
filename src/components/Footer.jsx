import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { RockTumblerzLogo } from './Playful3D';
import { BRAND } from '../data/content';

export default function Footer({ onOpenBooking }) {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#342213] text-[#F6E7D5] pt-16 pb-24 lg:pb-10 relative overflow-hidden">
      {/* Subtle warm top accent */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#BF440F] via-[#9F2F2B] to-[#F6E7D5]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">

          {/* Brand */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" className="inline-block">
              <RockTumblerzLogo size={54} darkText={false} />
            </Link>

            <p className="text-[13.5px] text-[#F6E7D5]/80 leading-[1.75] max-w-sm">
              Rock Tumblerz is a movement-led preschool where the freedom of play and the
              purpose of teaching come together through open playscapes and imaginative Learning Worlds.
            </p>

            <p className="text-[12.5px] font-semibold text-[#F6E7D5] italic">
              {BRAND.mantra}
            </p>

            <button
              type="button"
              onClick={() => onOpenBooking?.('nanakramguda')}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#BF440F] text-[#FFFFFF] text-[13px] font-bold tactile-btn-butter cursor-pointer"
            >
              Book a Centre Visit
            </button>
          </div>

          {/* Explore Pages */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F6E7D5]/70">Explore Pages</h4>
            <ul className="space-y-2.5 text-[13.5px]">
              {[
                ['Home', '/'],
                ['Our Philosophy', '/philosophy'],
                ['Why Movement Matters', '/movement'],
                ['Growing in Every Way', '/curriculum'],
                ['A Morning at Rock Tumblerz', '/day'],
                ['People & Expertise', '/people'],
                ['Our Centres', '/centres'],
                ['Admissions', '/admissions'],
                ['Frequently Asked Questions', '/faq'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-[#F6E7D5]/75 hover:text-[#FFFFFF] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Centres */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F6E7D5]/70">Our Centres</h4>
            <div className="space-y-3">
              {[
                { name: 'Nanakramguda', at: 'Rock Tumblerz at Kidz District', status: 'Open', bg: '#BF440F', text: '#FFFFFF' },
                { name: 'Kokapet', at: 'Rock Tumblerz at Peekazoo', status: 'Open', bg: '#BF440F', text: '#FFFFFF' },
                { name: 'Kismathpur', at: 'Rock Tumblerz at Play Panda', status: 'Coming Soon', bg: '#F6E7D5', text: '#342213' },
              ].map((c) => (
                <div key={c.name} className="flex items-center justify-between py-2.5 border-b border-white/10">
                  <div>
                    <div className="text-[13.5px] font-semibold text-[#FFFFFF]">{c.name}</div>
                    <div className="text-[12px] text-[#F6E7D5]/70">{c.at}</div>
                  </div>
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shrink-0"
                    style={{ backgroundColor: c.bg, color: c.text }}
                  >
                    {c.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 space-y-1 text-[12.5px] text-[#F6E7D5]/75">
              <div>{BRAND.scheduleShort}</div>
              <a href={`mailto:${BRAND.email}`} className="hover:text-[#FFFFFF] transition-colors inline-block">
                {BRAND.email}
              </a>
            </div>
          </div>

        </div>

        {/* References */}
        <div className="py-5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11.5px] text-[#F6E7D5]/60">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-semibold text-[#FFFFFF]/80">References:</span>
            <span>American Academy of Pediatrics — The Power of Play</span>
            <span className="hidden sm:inline">·</span>
            <span>National Education Policy 2020</span>
            <span className="hidden sm:inline">·</span>
            <span>NCERT NCF-FS</span>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-[#F6E7D5] hover:text-[#FFFFFF] transition-colors cursor-pointer"
          >
            Back to top
            <ArrowUp size={13} />
          </button>
        </div>

        {/* Bottom */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11.5px] text-[#F6E7D5]/50">
          <p>© {new Date().getFullYear()} Rock Tumblerz — An Exploratory Studio for Toddlers.</p>
          <p className="italic">“Because preparing children for school should never mean rushing them through childhood.”</p>
        </div>
      </div>
    </footer>
  );
}
