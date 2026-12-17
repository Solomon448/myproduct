import React from 'react';
import { BENTO_DETAILS, BentoDetail } from '../data/doneData';

interface BenefitsBentoProps {
  onSelectBento: (detail: BentoDetail) => void;
}

export const BenefitsBento: React.FC<BenefitsBentoProps> = ({ onSelectBento }) => {
  return (
    <section
      id="benefits"
      className="relative w-full bg-[#FEF5EC] pt-10 sm:pt-14 pb-16 sm:pb-24 overflow-hidden"
    >
      <div className="relative max-w-[1040px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Top Centered Badge + Headline + Floating Strawberry */}
        <div className="relative flex flex-col items-center text-center mb-10 sm:mb-14">
          {/* Floating Strawberry on Left (matching reference composition) */}
          <img
            src="/assets/done/strawberry.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="hidden sm:block absolute left-2 md:left-6 lg:left-10 bottom-0 translate-y-6 w-14 md:w-18 lg:w-20 h-auto pointer-events-none select-none drop-shadow-[0_10px_14px_rgba(67,12,9,0.12)]"
          />

          <span className="inline-flex items-center justify-center rounded-full border border-[#430C09]/45 px-5 py-1.5 text-[11px] sm:text-xs font-medium tracking-[0.1em] uppercase text-[#430C09]">
            BENEFITS
          </span>

          <h2
            className="mt-5 sm:mt-6 font-display text-[#430C09] leading-[1.03] tracking-[-0.025em] text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)' }}
          >
            <span className="block font-black">Your gut knows</span>
            <span className="block font-normal">so does science</span>
          </h2>
        </div>

        {/* Exact 3-Column Bento Grid on Desktop, 2-Column on Tablet, 1-Column on Mobile */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[repeat(3,210px)] gap-3 sm:gap-3.5">
          {/* Col 1, Row 1: Brown Solid Text Card */}
          <button
            type="button"
            onClick={() => onSelectBento(BENTO_DETAILS['better-gut'])}
            className="group relative flex flex-col items-center justify-center text-center rounded-[20px] bg-[#803D2D] text-[#FCF8ED] px-7 py-9 sm:py-10 min-h-[210px] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#430C09] cursor-pointer lg:col-start-1 lg:row-start-1"
          >
            <h3 className="font-display font-bold text-[22px] sm:text-[24px] leading-[1.15] tracking-[-0.015em]">
              Better gut, better you
            </h3>
            <p className="mt-3 text-[13.5px] sm:text-[14px] leading-[1.45] text-[#FCF8ED]/90 max-w-[240px]">
              High fiber. No lactose. No bloat. Just a smooth ride for your gut.
            </p>
          </button>

          {/* Col 2, Row 1: Amber Orange Solid Text Card */}
          <button
            type="button"
            onClick={() => onSelectBento(BENTO_DETAILS['daily-movement'])}
            className="group relative flex flex-col items-center justify-center text-center rounded-[20px] bg-[#FC9900] text-[#2D110A] px-7 py-9 sm:py-10 min-h-[210px] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#430C09] cursor-pointer lg:col-start-2 lg:row-start-1"
          >
            <h3 className="font-display font-bold text-[22px] sm:text-[24px] leading-[1.14] tracking-[-0.015em] max-w-[240px]">
              Daily movement starts from within
            </h3>
            <p className="mt-3 text-[13.5px] sm:text-[14px] leading-[1.45] text-[#2D110A]/90 max-w-[250px]">
              Powered by protein and prebiotic fiber to support gut health and strength.
            </p>
          </button>

          {/* Col 3, Row 1–2 (Tall): Pink Sweater Hand Holding Strawberry Carton */}
          <button
            type="button"
            onClick={() => onSelectBento(BENTO_DETAILS['pink-hand'])}
            aria-label="Explore DONE Strawberry flavor"
            className="group relative overflow-hidden rounded-[20px] bg-[#FF7B8E] min-h-[360px] md:min-h-[420px] lg:min-h-0 lg:col-start-3 lg:row-start-1 lg:row-span-2 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#430C09] cursor-pointer"
          >
            <img
              src="/assets/done/card-pink-hand.jpg"
              alt="Hand in pink knit sweater holding a DONE Strawberry Prebiotic Protein Drink carton"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center scale-[1.03] group-hover:scale-[1.06] transition-transform duration-300"
            />
          </button>

          {/* Col 1, Row 2–3 (Tall): Three Hands Holding DONE Cartons Against Blue Sky */}
          <button
            type="button"
            onClick={() => onSelectBento(BENTO_DETAILS['sky-hands'])}
            aria-label="Explore DONE anywhere convenience"
            className="group relative overflow-hidden rounded-[20px] bg-[#0B77C5] min-h-[360px] md:min-h-[420px] lg:min-h-0 lg:col-start-1 lg:row-start-2 lg:row-span-2 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#430C09] cursor-pointer"
          >
            <img
              src="/assets/done/card-sky-hands.jpg"
              alt="Three hands holding DONE Salted Caramel, Chocolate, and Strawberry cartons against a bright blue sky"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center scale-[1.03] group-hover:scale-[1.06] transition-transform duration-300"
            />
          </button>

          {/* Col 2, Row 2: Three Cartons with Flying Strawberries, Caramel & Chocolate */}
          <button
            type="button"
            onClick={() => onSelectBento(BENTO_DETAILS['flying-snacks'])}
            aria-label="Explore DONE signature flavors"
            className="group relative overflow-hidden rounded-[20px] bg-[#794A35] min-h-[210px] lg:min-h-0 lg:col-start-2 lg:row-start-2 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#430C09] cursor-pointer"
          >
            <img
              src="/assets/done/card-flying-snacks.jpg"
              alt="DONE Strawberry, Salted Caramel, and Chocolate cartons surrounded by fresh strawberries, caramel cubes, and chocolate chunks"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center scale-[1.03] group-hover:scale-[1.06] transition-transform duration-300"
            />
          </button>

          {/* Col 2, Row 3: Coral Pink Solid Text Card */}
          <button
            type="button"
            onClick={() => onSelectBento(BENTO_DETAILS['clean-tasted'])}
            className="group relative flex flex-col items-center justify-center text-center rounded-[20px] bg-[#F36A74] text-[#FCF8ED] px-7 py-9 sm:py-10 min-h-[210px] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#430C09] cursor-pointer lg:col-start-2 lg:row-start-3"
          >
            <h3 className="font-display font-bold text-[22px] sm:text-[24px] leading-[1.15] tracking-[-0.015em] max-w-[230px]">
              Clean never tasted this good
            </h3>
            <p className="mt-3 text-[13.5px] sm:text-[14px] leading-[1.45] text-[#FCF8ED]/95 max-w-[225px]">
              No seed oils. Nothing artificial. Easy on your gut.
            </p>
          </button>

          {/* Col 3, Row 3: Diagonal Flatlay of DONE Cartons */}
          <button
            type="button"
            onClick={() => onSelectBento(BENTO_DETAILS['flatlay'])}
            aria-label="Shop the DONE variety pack"
            className="group relative overflow-hidden rounded-[20px] bg-[#F6E3DD] min-h-[210px] lg:min-h-0 lg:col-start-3 lg:row-start-3 md:col-span-2 lg:col-span-1 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#430C09] cursor-pointer"
          >
            <img
              src="/assets/done/card-flatlay.jpg"
              alt="Overhead diagonal flatlay of DONE Strawberry, Salted Caramel, and Chocolate cartons"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center scale-[1.03] group-hover:scale-[1.06] transition-transform duration-300"
            />
          </button>

          {/* Floating Caramel Cubes tucked at Bottom Right below the Bento Grid */}
          <img
            src="/assets/done/caramel-cubes.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="hidden sm:block pointer-events-none select-none absolute -bottom-16 -right-4 lg:-right-8 w-24 sm:w-28 lg:w-32 h-auto drop-shadow-[0_12px_16px_rgba(67,12,9,0.14)]"
          />
        </div>
      </div>
    </section>
  );
};
