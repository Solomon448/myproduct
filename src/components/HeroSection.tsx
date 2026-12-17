import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { FlavorId } from '../data/doneData';

interface HeroSectionProps {
  children?: React.ReactNode;
  onPlayVideo: () => void;
  onSelectFlavor: (flavorId: FlavorId) => void;
}

const CARTON_HOTSPOTS: {
  id: FlavorId;
  label: string;
  sublabel: string;
  className: string;
}[] = [
  {
    id: 'salted-caramel',
    label: 'Salted Caramel',
    sublabel: '20g Protein · High Fiber',
    className: 'left-[2%] top-[10%] w-[31%] h-[82%]',
  },
  {
    id: 'chocolate',
    label: 'Chocolate',
    sublabel: '20g Protein · Lactose Free',
    className: 'left-[35%] top-[0%] w-[31%] h-[84%]',
  },
  {
    id: 'strawberry',
    label: 'Strawberry',
    sublabel: '20g Protein · No Added Sugar',
    className: 'left-[67%] top-[12%] w-[32%] h-[82%]',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  children,
  onPlayVideo,
  onSelectFlavor,
}) => {
  const [hoveredFlavor, setHoveredFlavor] = useState<FlavorId | null>(null);

  return (
    <section
      id="top"
      className="relative overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #F66D77 0%, #F98B92 38%, #FDA3A8 64%, #FFA6AA 100%)',
      }}
    >
      {/* Top Bar passed as children */}
      {children}

      {/* Hero Content */}
      <div className="relative max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-12 lg:pt-12 pb-6 sm:pb-10 lg:pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-4">
          {/* Left Copy + Play Video Badge */}
          <div className="lg:col-span-6 flex flex-col justify-between lg:min-h-[380px] xl:min-h-[430px] z-10">
            <div>
              <h1
                className="font-display font-black text-[#430C09] leading-[0.95] tracking-[-0.028em] text-balance"
                style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.45rem)' }}
              >
                Your gut&apos;s favorite
                <br />
                protein drink
              </h1>

              <p className="mt-4 sm:mt-5 text-[14.5px] sm:text-[16px] leading-[1.45] text-[#430C09] font-medium max-w-[360px]">
                DONE is the protein drink you&apos;ll actually finish and crave again tomorrow.
              </p>
            </div>

            {/* Play Video Circular Badge (Desktop & Tablet inline, Mobile centered/tucked) */}
            <div className="mt-7 sm:mt-10 lg:mt-14 flex items-center gap-4">
              <button
                type="button"
                onClick={onPlayVideo}
                aria-label="Play DONE product video"
                className="group relative inline-flex items-center justify-center w-[100px] h-[100px] sm:w-[112px] sm:h-[112px] rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#430C09]"
              >
                {/* Rotating Circular Text SVG */}
                <svg
                  viewBox="0 0 120 120"
                  className="w-full h-full animate-spin-slow text-[#430C09]"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="playCirclePath"
                      d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                    />
                  </defs>
                  <text
                    fill="currentColor"
                    fontSize="10.2"
                    fontWeight="700"
                    letterSpacing="2.45"
                  >
                    <textPath href="#playCirclePath" startOffset="0%">
                      • PLAY VIDEO • PLAY VIDEO • PLAY VIDEO
                    </textPath>
                  </text>
                </svg>

                {/* Center Dark Play Circle */}
                <span className="absolute inset-0 m-auto w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#430C09] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-200">
                  <Play className="w-4 h-4 sm:w-4.5 sm:h-4.5 fill-current translate-x-[1px]" aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>

          {/* Right Product Trio Visual */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end items-end mt-2 lg:mt-0">
            <div className="relative w-full max-w-[480px] sm:max-w-[540px] lg:max-w-[600px] lg:-ml-10">
              <img
                src="/assets/done/hero-cartons.png"
                alt="DONE Prebiotic Protein Drink cartons in Salted Caramel, Chocolate, and Strawberry flavors"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain select-none drop-shadow-[0_12px_20px_rgba(120,20,30,0.08)]"
              />

              {/* Interactive Clickable Hotspots over each Carton */}
              {CARTON_HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => onSelectFlavor(spot.id)}
                  onMouseEnter={() => setHoveredFlavor(spot.id)}
                  onMouseLeave={() => setHoveredFlavor(null)}
                  onFocus={() => setHoveredFlavor(spot.id)}
                  onBlur={() => setHoveredFlavor(null)}
                  aria-label={`Shop ${spot.label} — ${spot.sublabel}`}
                  className={`absolute ${spot.className} rounded-2xl cursor-pointer focus-visible:outline-2 focus-visible:outline-white/90 transition-colors`}
                >
                  {hoveredFlavor === spot.id && (
                    <span className="hidden sm:inline-flex flex-col items-center absolute -top-9 left-1/2 -translate-x-1/2 bg-[#430C09] text-white px-3 py-1.5 rounded-xl text-[11px] font-medium whitespace-nowrap shadow-lg pointer-events-none z-20">
                      <span className="font-semibold">{spot.label}</span>
                      <span className="text-[10px] text-[#FDA3A8]">{spot.sublabel} · Tap to view</span>
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
