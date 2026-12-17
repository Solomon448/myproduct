import React, { useState } from 'react';
import { X } from 'lucide-react';
import { AttributePill, MARQUEE_ROW_1, MARQUEE_ROW_2 } from '../data/doneData';

export const AttributeMarquee: React.FC = () => {
  const [selectedPill, setSelectedPill] = useState<AttributePill | null>(null);

  const renderPill = (item: AttributePill, idx: number, prefix: string) => (
    <button
      key={`${prefix}-${item.id}-${idx}`}
      type="button"
      onClick={() =>
        setSelectedPill((prev) => (prev?.label === item.label ? null : item))
      }
      style={{
        backgroundColor: item.bgHex,
        color: item.textHex,
      }}
      className="inline-flex items-center justify-center rounded-full px-5 sm:px-6 py-2 sm:py-2.5 text-[13px] sm:text-[14px] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.04] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#430C09]"
    >
      {item.label}
    </button>
  );

  return (
    <section
      aria-label="Nutritional highlights"
      className="w-full bg-[#FEF5EC] pt-7 sm:pt-9 pb-5 sm:pb-7 overflow-hidden"
    >
      <div className="marquee-group flex flex-col gap-3 sm:gap-3.5">
        {/* Row 1 */}
        <div className="relative flex overflow-hidden">
          <div className="flex w-max items-center gap-3 sm:gap-3.5 animate-marquee-left">
            {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, idx) =>
              renderPill(item, idx, 'r1')
            )}
          </div>
        </div>

        {/* Row 2 */}
        <div className="relative flex overflow-hidden">
          <div className="flex w-max items-center gap-3 sm:gap-3.5 animate-marquee-right">
            {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, idx) =>
              renderPill(item, idx, 'r2')
            )}
          </div>
        </div>
      </div>

      {/* Expandable Attribute Science Detail Banner when a pill is clicked */}
      {selectedPill && (
        <div className="max-w-[780px] mx-auto px-4 sm:px-6 mt-5">
          <div
            role="region"
            aria-label={selectedPill.headline}
            className="flex items-start justify-between gap-4 rounded-2xl bg-white border border-[#430C09]/10 px-5 py-4 shadow-xs"
          >
            <div className="flex items-start gap-3.5">
              <span
                style={{ backgroundColor: selectedPill.bgHex, color: selectedPill.textHex }}
                className="inline-flex rounded-full px-3.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 mt-0.5"
              >
                {selectedPill.label}
              </span>
              <div>
                <h3 className="text-sm sm:text-[15px] font-bold text-[#430C09]">
                  {selectedPill.headline}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#430C09]/80 leading-relaxed">
                  {selectedPill.detail}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedPill(null)}
              aria-label="Close nutrition detail"
              className="p-1.5 rounded-full text-[#430C09]/60 hover:text-[#430C09] hover:bg-[#FEF5EC] transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
