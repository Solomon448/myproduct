import React from 'react';
import { ShoppingBag } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenStory: () => void;
  onOpenFlavors: () => void;
  onOpenCart: () => void;
  onSocialClick: (network: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenStory,
  onOpenFlavors,
  onOpenCart,
  onSocialClick,
}) => {
  return (
    <header className="relative z-20 w-full max-w-[1160px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-6">
      <div className="flex items-center justify-between gap-3">
        {/* Left: Social Icon Circles */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onSocialClick('TikTok')}
            aria-label="DONE on TikTok"
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-[#430C09] flex items-center justify-center shadow-xs hover:scale-105 active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#430C09] cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" aria-hidden="true">
              <path d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => onSocialClick('Instagram')}
            aria-label="DONE on Instagram"
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-[#430C09] flex items-center justify-center shadow-xs hover:scale-105 active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#430C09] cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-current fill-none" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.8" className="fill-current stroke-none" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => onSocialClick('Facebook')}
            aria-label="DONE on Facebook"
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-[#430C09] flex items-center justify-center shadow-xs hover:scale-105 active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#430C09] cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" aria-hidden="true">
              <path d="M13.5 21v-7.6h2.55l.38-2.96H13.5V8.55c0-.86.24-1.44 1.47-1.44h1.57V4.46c-.27-.04-1.2-.12-2.28-.12-2.26 0-3.81 1.38-3.81 3.91v2.19H7.9v2.96h2.55V21h3.05z" />
            </svg>
          </button>
        </div>

        {/* Center: DONE Logo Pill */}
        <a
          href="#top"
          aria-label="DONE home"
          className="inline-flex items-center justify-center bg-white rounded-full px-3.5 sm:px-4 py-1 sm:py-1.5 shadow-xs hover:scale-[1.03] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#430C09] shrink-0"
        >
          <span className="font-condensed font-extrabold text-[#430C09] text-lg sm:text-[22px] tracking-[-0.02em] leading-none uppercase">
            DONE
          </span>
        </a>

        {/* Right: Story & Flavors Pill Buttons (+ subtle Bag chip when items > 0) */}
        <nav aria-label="Primary" className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenStory}
            className="bg-white text-[#430C09] hover:bg-[#FEF5EC] rounded-full px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 shadow-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#430C09]"
          >
            Our story
          </button>

          <button
            type="button"
            onClick={onOpenFlavors}
            className="bg-white text-[#430C09] hover:bg-[#FEF5EC] rounded-full px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 shadow-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#430C09]"
          >
            Our flavors
          </button>

          {cartCount > 0 && (
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag with ${cartCount} items`}
              className="inline-flex items-center gap-1.5 bg-[#430C09] text-white rounded-full px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 shadow-xs hover:bg-[#5E1612] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="tabular-nums">{cartCount}</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};
