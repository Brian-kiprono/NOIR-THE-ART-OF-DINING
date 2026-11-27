import { useState } from 'react';
import { ArrowUpRight, MapPin, X } from 'lucide-react';
import { LOCATION_DETAILS } from '../data/restaurantData';

export function LocationContact() {
  const [directionsOpen, setDirectionsOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <>
      <section
        id="contact"
        className="bg-[#111110] text-[#F6F3EC] py-24 lg:py-28 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Address, Hours, Contact */}
            <div className="lg:col-span-6 space-y-10">
              <div>
                <p className="text-xs tracking-[0.22em] uppercase text-[#C9AE7E] mb-3">
                  08 · Location &amp; Hours
                </p>
                <h2 className="font-editorial text-[clamp(2rem,3.4vw,3rem)] leading-[1.08] font-normal">
                  Visit the Concept House
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-white/12 pt-8">
                <div>
                  <h3 className="text-xs tracking-[0.16em] uppercase text-[#9C968A] mb-3">
                    {LOCATION_DETAILS.conceptLabel}
                  </h3>
                  <p className="text-sm text-[#F6F3EC] leading-relaxed">
                    {LOCATION_DETAILS.addressLine1}
                    <br />
                    {LOCATION_DETAILS.addressLine2}
                  </p>
                  <button
                    type="button"
                    onClick={() => setDirectionsOpen(true)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-[#C9AE7E] hover:text-[#F6F3EC] transition-colors"
                  >
                    <span>View Directions Note</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div>
                  <h3 className="text-xs tracking-[0.16em] uppercase text-[#9C968A] mb-3">
                    Concierge &amp; Inquiries
                  </h3>
                  <p className="text-sm text-[#F6F3EC] tabular-figures">
                    {LOCATION_DETAILS.phone}
                  </p>
                  <a
                    href={`mailto:${LOCATION_DETAILS.email}`}
                    className="mt-1.5 inline-block text-sm text-[#D6D0C4] hover:text-[#C9AE7E] transition-colors"
                  >
                    {LOCATION_DETAILS.email}
                  </a>
                </div>
              </div>

              <div className="border-t border-white/12 pt-8">
                <h3 className="text-xs tracking-[0.16em] uppercase text-[#9C968A] mb-4">
                  Illustrative Service Hours
                </h3>
                <dl className="space-y-2.5 text-sm">
                  {LOCATION_DETAILS.hours.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-baseline justify-between border-b border-white/8 pb-2"
                    >
                      <dt className="text-[#D6D0C4]">{row.days}</dt>
                      <dd className="tabular-figures text-[#F6F3EC]">
                        {row.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Architectural Location Schematic Placeholder */}
            <div className="lg:col-span-6">
              <div className="border border-white/15 bg-[#171614] p-6 sm:p-8">
                <div className="flex items-center justify-between text-xs tracking-[0.14em] uppercase text-[#9C968A] mb-5">
                  <span>Architectural District Map (Placeholder)</span>
                  <span className="text-[#C9AE7E]">Fictional Coordinates</span>
                </div>

                <div className="relative aspect-[16/10] w-full bg-[#111110] border border-white/10 overflow-hidden">
                  <svg
                    viewBox="0 0 640 400"
                    className="w-full h-full"
                    role="img"
                    aria-label="Minimalist architectural street schematic showing fictional location of NOIRÉ"
                  >
                    <rect width="640" height="400" fill="#111110" />
                    {/* Subtle street grid */}
                    <g stroke="#292724" strokeWidth="1.5">
                      <line x1="0" y1="110" x2="640" y2="110" />
                      <line x1="0" y1="220" x2="640" y2="220" />
                      <line x1="0" y1="315" x2="640" y2="315" />
                      <line x1="150" y1="0" x2="150" y2="400" />
                      <line x1="330" y1="0" x2="330" y2="400" />
                      <line x1="490" y1="0" x2="490" y2="400" />
                    </g>
                    {/* River / Boulevard accent */}
                    <path
                      d="M 0 58 Q 280 82 640 42"
                      fill="none"
                      stroke="#2F343B"
                      strokeWidth="18"
                    />
                    <text
                      x="32"
                      y="206"
                      fill="#787268"
                      fontSize="11"
                      letterSpacing="2"
                    >
                      RUE DE VERNEUIL (SAMPLE)
                    </text>
                    {/* NOIRÉ Pin */}
                    <circle
                      cx="330"
                      cy="220"
                      r="22"
                      fill="#C9AE7E"
                      fillOpacity="0.16"
                    />
                    <circle cx="330" cy="220" r="6" fill="#C9AE7E" />
                    <text
                      x="346"
                      y="214"
                      fill="#F6F3EC"
                      fontSize="14"
                      letterSpacing="3"
                    >
                      NOIRÉ
                    </text>
                  </svg>

                  <div className="absolute bottom-4 left-4 right-4 bg-[#171614]/95 border border-white/12 px-4 py-3 flex items-center justify-between gap-4 text-xs">
                    <span className="flex items-center gap-2 text-[#D6D0C4]">
                      <MapPin className="w-3.5 h-3.5 text-[#C9AE7E]" aria-hidden="true" />
                      <span>Sample District · Not an operating venue</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setDirectionsOpen(true)}
                      className="text-[#C9AE7E] hover:underline whitespace-nowrap"
                    >
                      Directions Info
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#0C0C0B] text-[#9C968A] py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5">
              <a
                href="#home"
                className="font-editorial text-2xl tracking-[0.22em] text-[#F6F3EC]"
              >
                NOIRÉ
              </a>
              <p className="mt-3 text-xs leading-relaxed max-w-sm">
                Independent fictional fine-dining concept project. All menus, prices, chef biography, and venue addresses are illustrative placeholders.
              </p>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-[11px] tracking-[0.16em] uppercase text-[#F6F3EC] mb-3">
                Navigation
              </h3>
              <ul className="grid grid-cols-2 gap-y-2 text-xs">
                <li>
                  <a href="#home" className="hover:text-[#F6F3EC] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#story" className="hover:text-[#F6F3EC] transition-colors">
                    Our Story
                  </a>
                </li>
                <li>
                  <a href="#menu" className="hover:text-[#F6F3EC] transition-colors">
                    Menu
                  </a>
                </li>
                <li>
                  <a href="#experience" className="hover:text-[#F6F3EC] transition-colors">
                    Experience
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#F6F3EC] transition-colors">
                    Gallery
                  </a>
                </li>
                <li>
                  <a href="#reservations" className="hover:text-[#F6F3EC] transition-colors">
                    Reservations
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#F6F3EC] transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-[11px] tracking-[0.16em] uppercase text-[#F6F3EC] mb-3">
                Connect &amp; Legal
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      setDirectionsOpen(true);
                    }}
                    className="hover:text-[#F6F3EC] transition-colors"
                  >
                    Instagram (Concept Placeholder)
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setPrivacyOpen(true)}
                    className="hover:text-[#F6F3EC] transition-colors"
                  >
                    Privacy &amp; Concept Notice
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
            <p>© 2026 NOIRÉ Concept Showcase. Independent fictional project.</p>
            <p className="text-[#787268]">
              Not affiliated with any operating restaurant.
            </p>
          </div>
        </div>
      </footer>

      {/* Directions Placeholder Dialog */}
      {directionsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="directions-modal-title"
          className="fixed inset-0 z-50 bg-[#0A0A09]/85 flex items-center justify-center p-4"
          onClick={() => setDirectionsOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#181715] border border-white/15 p-7 text-[#F6F3EC]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 id="directions-modal-title" className="font-editorial text-2xl">
                Concept Location Notice
              </h3>
              <button
                type="button"
                onClick={() => setDirectionsOpen(false)}
                aria-label="Close directions notice"
                className="w-10 h-10 inline-flex items-center justify-center text-[#B8B2A6] hover:text-[#F6F3EC]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <p className="text-sm text-[#D6D0C4] leading-relaxed">
              The address <span className="text-[#F6F3EC]">{LOCATION_DETAILS.addressLine1}</span> is a fictional placeholder created for this hospitality design concept. NOIRÉ does not operate a physical dining room.
            </p>
            <button
              type="button"
              onClick={() => setDirectionsOpen(false)}
              className="mt-6 px-5 py-2.5 bg-[#C9AE7E] text-[#111110] text-xs font-medium tracking-[0.14em] uppercase"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Privacy Notice Dialog */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 bg-[#0A0A09]/85 flex items-center justify-center p-4"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#181715] border border-white/15 p-7 text-[#F6F3EC]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 id="privacy-modal-title" className="font-editorial text-2xl">
                Privacy &amp; Concept Disclaimer
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy notice"
                className="w-10 h-10 inline-flex items-center justify-center text-[#B8B2A6] hover:text-[#F6F3EC]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <p className="text-sm text-[#D6D0C4] leading-relaxed">
              This website collects zero personal data. Any reservation details entered on this page remain strictly in local browser memory for demonstration purposes and are cleared upon refresh.
            </p>
            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              className="mt-6 px-5 py-2.5 bg-[#C9AE7E] text-[#111110] text-xs font-medium tracking-[0.14em] uppercase"
            >
              Understood
            </button>
          </div>
        </div>
      )}
    </>
  );
}
