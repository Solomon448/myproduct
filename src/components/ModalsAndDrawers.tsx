import React, { useEffect, useState } from 'react';
import {
  Check,
  Minus,
  Pause,
  Play,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { BentoDetail, FLAVORS, FlavorId, FlavorItem } from '../data/doneData';

export interface CartItem {
  key: string;
  flavorId: FlavorId;
  flavorName: string;
  packSize: 6 | 12 | 24;
  subscribe: boolean;
  unitPrice: number;
  qty: number;
  accentHex: string;
}

/* -------------------------------------------------------------------------- */
/* 1. Play Video Showcase Modal                                               */
/* -------------------------------------------------------------------------- */
interface VideoModalProps {
  open: boolean;
  onClose: () => void;
  onShopFlavor: (flavorId: FlavorId) => void;
}

const VIDEO_SCENES: {
  id: FlavorId;
  title: string;
  caption: string;
  img: string;
  bg: string;
}[] = [
  {
    id: 'variety',
    title: 'Meet DONE Prebiotic Protein',
    caption: '20g ultra-filtered protein, 6g prebiotic fiber, and zero lactose bloat.',
    img: '/assets/done/card-flying-snacks.jpg',
    bg: '#794A35',
  },
  {
    id: 'strawberry',
    title: 'Strawberry Cream',
    caption: 'Bright sun-ripened berry flavor with 140 calories and no synthetic dyes.',
    img: '/assets/done/card-pink-hand.jpg',
    bg: '#FF7B8E',
  },
  {
    id: 'salted-caramel',
    title: 'Salted Caramel & Chocolate',
    caption: 'Silky café-grade texture you will genuinely look forward to finishing.',
    img: '/assets/done/card-sky-hands.jpg',
    bg: '#0B77C5',
  },
];

export const VideoModal: React.FC<VideoModalProps> = ({
  open,
  onClose,
  onShopFlavor,
}) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!open || !playing) return;
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % VIDEO_SCENES.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [open, playing]);

  if (!open) return null;
  const scene = VIDEO_SCENES[sceneIdx];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="DONE brand film"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#240705]/75 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[680px] rounded-[24px] bg-[#FEF5EC] overflow-hidden shadow-2xl border border-[#430C09]/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Controls */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#430C09]/10">
          <div className="flex items-center gap-2.5">
            <span className="font-condensed font-extrabold text-[#430C09] text-lg tracking-tight">
              DONE
            </span>
            <span className="text-xs text-[#430C09]/65">Brand Film · 0:18</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="w-9 h-9 rounded-full bg-white text-[#430C09] flex items-center justify-center hover:bg-[#FADBE0] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Visual Frame */}
        <div
          className="relative aspect-[16/10] w-full overflow-hidden"
          style={{ backgroundColor: scene.bg }}
        >
          <img
            src={scene.img}
            alt={scene.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

          <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-white/80 font-medium">
                Chapter 0{sceneIdx + 1} / 03
              </p>
              <h3 className="mt-1 font-display font-bold text-2xl sm:text-3xl leading-tight">
                {scene.title}
              </h3>
              <p className="mt-1.5 text-sm text-white/90 max-w-md">{scene.caption}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause reel' : 'Play reel'}
                className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-xs text-white flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer"
              >
                {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 translate-x-[1px]" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onShopFlavor(scene.id);
                }}
                className="rounded-full bg-white text-[#430C09] px-5 py-2.5 text-xs font-semibold hover:bg-[#FEF5EC] transition-colors whitespace-nowrap cursor-pointer"
              >
                Shop Flavor
              </button>
            </div>
          </div>
        </div>

        {/* Chapter Scrubber */}
        <div className="grid grid-cols-3 gap-2 p-4 bg-[#FEF5EC]">
          {VIDEO_SCENES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSceneIdx(idx);
                setPlaying(false);
              }}
              className={`rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                idx === sceneIdx
                  ? 'bg-[#430C09] text-white'
                  : 'bg-white text-[#430C09] hover:bg-[#FADBE0]/50'
              }`}
            >
              <div className="text-[11px] opacity-70 tabular-nums">0{idx + 1}</div>
              <div className="text-xs font-semibold truncate">{item.title}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Our Story Modal                                                         */
/* -------------------------------------------------------------------------- */
interface StoryModalProps {
  open: boolean;
  onClose: () => void;
  onOpenFlavors: () => void;
}

export const StoryModal: React.FC<StoryModalProps> = ({
  open,
  onClose,
  onOpenFlavors,
}) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Our story"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#240705]/65 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[640px] max-h-[90vh] overflow-y-auto rounded-[24px] bg-[#FEF5EC] p-6 sm:p-8 shadow-2xl border border-[#430C09]/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex rounded-full border border-[#430C09]/40 px-4 py-1 text-[11px] font-medium tracking-[0.1em] uppercase text-[#430C09]">
            OUR STORY
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close our story"
            className="w-9 h-9 rounded-full bg-white text-[#430C09] flex items-center justify-center hover:bg-[#FADBE0] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <h2 className="mt-5 font-display font-black text-3xl sm:text-4xl text-[#430C09] leading-[1.04]">
          Why we built a protein drink for your gut first.
        </h2>

        <p className="mt-4 text-[15px] leading-[1.65] text-[#430C09]/85">
          Every protein shake in the aisle promised big macros—and delivered chalky grit, seed-oil emulsifiers, synthetic sucralose, and an afternoon of bloating. We knew your daily protein ritual shouldn&apos;t feel like a chore.
        </p>

        <p className="mt-3 text-[15px] leading-[1.65] text-[#430C09]/85">
          DONE pairs 20g of cold-filtered lactose-free milk protein with 6g of organic chicory root prebiotic fiber in a light 8.4 fl oz carton. No gums, no added sugar, no seed oils—just smooth flavor you&apos;ll actually finish.
        </p>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { num: '20g', label: 'Complete protein' },
            { num: '6g', label: 'Prebiotic fiber' },
            { num: '0g', label: 'Added sugar' },
            { num: '100%', label: 'Lactose free' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white p-4 text-center border border-[#430C09]/8"
            >
              <div className="font-display font-black text-2xl text-[#430C09] tabular-nums">
                {stat.num}
              </div>
              <div className="mt-1 text-xs text-[#430C09]/70">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-5 py-2.5 text-xs font-semibold text-[#430C09] hover:bg-white transition-colors cursor-pointer"
          >
            Back to page
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenFlavors();
            }}
            className="rounded-full bg-[#430C09] text-white px-6 py-2.5 text-xs font-semibold hover:bg-[#5E1612] transition-colors cursor-pointer"
          >
            Explore Our Flavors
          </button>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. Bento Card Science / Spotlight Modal                                    */
/* -------------------------------------------------------------------------- */
interface BentoModalProps {
  detail: BentoDetail | null;
  onClose: () => void;
  onShopFlavor: (flavorId: FlavorId) => void;
}

export const BentoDetailModal: React.FC<BentoModalProps> = ({
  detail,
  onClose,
  onShopFlavor,
}) => {
  if (!detail) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={detail.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#240705]/65 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[500px] rounded-[24px] bg-[#FEF5EC] p-6 sm:p-8 shadow-2xl border border-[#430C09]/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-[#430C09]/70">{detail.subtitle}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail"
            className="w-9 h-9 rounded-full bg-white text-[#430C09] flex items-center justify-center hover:bg-[#FADBE0] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <h3 className="mt-4 font-display font-black text-2xl sm:text-3xl text-[#430C09] leading-tight">
          {detail.title}
        </h3>
        <p className="mt-3 text-[14.5px] leading-[1.6] text-[#430C09]/85">{detail.body}</p>

        <div
          className="mt-5 rounded-2xl px-4 py-3 text-xs sm:text-sm font-semibold text-white"
          style={{ backgroundColor: detail.accentHex }}
        >
          {detail.highlightStat}
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-5 py-2.5 text-xs font-semibold text-[#430C09] hover:bg-white transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              const target = detail.flavorId ?? 'variety';
              onClose();
              onShopFlavor(target);
            }}
            className="rounded-full bg-[#430C09] text-white px-5 py-2.5 text-xs font-semibold hover:bg-[#5E1612] transition-colors cursor-pointer"
          >
            Shop This Formula
          </button>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. Our Flavors & Shopping Bag Slide-Over Drawer                            */
/* -------------------------------------------------------------------------- */
interface ShopDrawerProps {
  open: boolean;
  initialTab: 'flavors' | 'bag';
  selectedFlavorId: FlavorId;
  onSelectFlavorId: (id: FlavorId) => void;
  cart: CartItem[];
  onAddToCart: (item: Omit<CartItem, 'key' | 'qty'>) => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onClose: () => void;
}

const PACK_OPTIONS: { size: 6 | 12 | 24; label: string; multiplier: number }[] = [
  { size: 6, label: '6-Pack', multiplier: 0.57 },
  { size: 12, label: '12-Pack', multiplier: 1 },
  { size: 24, label: '24-Pack', multiplier: 1.85 },
];

export const ShopDrawer: React.FC<ShopDrawerProps> = ({
  open,
  initialTab,
  selectedFlavorId,
  onSelectFlavorId,
  cart,
  onAddToCart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onClose,
}) => {
  const [tab, setTab] = useState<'flavors' | 'bag'>(initialTab);
  const [packSize, setPackSize] = useState<6 | 12 | 24>(12);
  const [subscribe, setSubscribe] = useState(true);
  const [justAdded, setJustAdded] = useState(false);

  // Checkout state
  const [checkingOut, setCheckingOut] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [orderConfirmed, setOrderConfirmed] = useState<string | null>(null);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, open]);

  if (!open) return null;

  const activeFlavor: FlavorItem =
    FLAVORS.find((f) => f.id === selectedFlavorId) ?? FLAVORS[0];

  const packMultiplier =
    PACK_OPTIONS.find((p) => p.size === packSize)?.multiplier ?? 1;
  const basePrice = Math.round(activeFlavor.pricePer12Pack * packMultiplier);
  const finalPrice = subscribe ? Math.round(basePrice * 0.85) : basePrice;

  const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
  const freeShippingTarget = 65;
  const remainingForFreeShipping = Math.max(0, freeShippingTarget - subtotal);

  const handleAdd = () => {
    onAddToCart({
      flavorId: activeFlavor.id,
      flavorName: activeFlavor.name,
      packSize,
      subscribe,
      unitPrice: finalPrice,
      accentHex: activeFlavor.accentHex,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim()) return;
    setOrderConfirmed('DN-2048');
    onClearCart();
    setCheckingOut(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="DONE Flavors and Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end bg-[#240705]/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[480px] h-full bg-[#FEF5EC] shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#430C09]/10 bg-white/70">
          <div className="flex items-center gap-1.5 p-1 bg-[#430C09]/6 rounded-full">
            <button
              type="button"
              onClick={() => {
                setTab('flavors');
                setOrderConfirmed(null);
              }}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'flavors'
                  ? 'bg-[#430C09] text-white'
                  : 'text-[#430C09] hover:bg-white/70'
              }`}
            >
              Our flavors
            </button>
            <button
              type="button"
              onClick={() => setTab('bag')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'bag'
                  ? 'bg-[#430C09] text-white'
                  : 'text-[#430C09] hover:bg-white/70'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Bag</span>
              <span className="tabular-nums">({totalCount})</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="w-9 h-9 rounded-full bg-white text-[#430C09] flex items-center justify-center hover:bg-[#FADBE0] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5">
          {tab === 'flavors' ? (
            <div className="space-y-6">
              {/* Flavor Selector Pills */}
              <div>
                <div className="text-xs font-medium text-[#430C09]/65 mb-2.5">
                  Choose your flavor
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {FLAVORS.map((flavor) => {
                    const active = flavor.id === activeFlavor.id;
                    return (
                      <button
                        key={flavor.id}
                        type="button"
                        onClick={() => onSelectFlavorId(flavor.id)}
                        className={`flex items-center gap-2.5 rounded-2xl px-3.5 py-3 text-left border transition-all cursor-pointer ${
                          active
                            ? 'bg-white border-[#430C09] shadow-xs'
                            : 'bg-white/55 border-[#430C09]/10 hover:bg-white'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full shrink-0"
                          style={{ backgroundColor: flavor.accentHex }}
                          aria-hidden="true"
                        />
                        <span className="text-xs sm:text-[13px] font-semibold text-[#430C09] truncate">
                          {flavor.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Flavor Showcase Card */}
              <div
                className="rounded-[22px] p-5 border border-[#430C09]/10"
                style={{ backgroundColor: activeFlavor.surfaceHex }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display font-black text-2xl text-[#430C09]">
                      {activeFlavor.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#430C09]/75">
                      {activeFlavor.tagline}
                    </p>
                  </div>
                  <span
                    className="rounded-full px-3 py-1 text-xs font-bold text-white tabular-nums shrink-0"
                    style={{ backgroundColor: activeFlavor.accentHex }}
                  >
                    ${finalPrice}
                  </span>
                </div>

                <p className="mt-3 text-[13.5px] leading-relaxed text-[#430C09]/85">
                  {activeFlavor.description}
                </p>

                {/* Macros Strip */}
                <div className="mt-4 grid grid-cols-4 gap-2">
                  {[
                    { k: 'Protein', v: activeFlavor.protein },
                    { k: 'Fiber', v: activeFlavor.fiber },
                    { k: 'Sugar', v: activeFlavor.sugar },
                    { k: 'Calories', v: `${activeFlavor.calories}` },
                  ].map((m) => (
                    <div
                      key={m.k}
                      className="rounded-xl bg-white/80 px-2 py-2 text-center"
                    >
                      <div className="text-xs font-bold text-[#430C09] tabular-nums">
                        {m.v}
                      </div>
                      <div className="text-[10px] text-[#430C09]/65">{m.k}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-medium text-[#430C09]/80">
                  {activeFlavor.notes.map((n, i) => (
                    <span key={n}>
                      {i > 0 && <span className="mr-3">·</span>}
                      {n}
                    </span>
                  ))}
                </div>
              </div>

              {/* Pack Size */}
              <div>
                <div className="text-xs font-medium text-[#430C09]/65 mb-2">
                  Pack size (8.4 fl oz / 250 mL each)
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {PACK_OPTIONS.map((opt) => {
                    const selected = packSize === opt.size;
                    return (
                      <button
                        key={opt.size}
                        type="button"
                        onClick={() => setPackSize(opt.size)}
                        className={`rounded-xl py-2.5 text-xs font-semibold border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#430C09] text-white border-[#430C09]'
                            : 'bg-white text-[#430C09] border-[#430C09]/12 hover:border-[#430C09]/40'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Frequency Toggle */}
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setSubscribe(true)}
                  className={`w-full flex items-center justify-between rounded-2xl px-4 py-3 border text-left transition-colors cursor-pointer ${
                    subscribe
                      ? 'bg-white border-[#430C09]'
                      : 'bg-white/55 border-[#430C09]/12'
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold text-[#430C09]">
                      Subscribe &amp; Save 15%
                    </div>
                    <div className="text-[11px] text-[#430C09]/65">
                      Monthly delivery · Pause or cancel anytime
                    </div>
                  </div>
                  <span className="text-sm font-bold text-[#430C09] tabular-nums">
                    ${Math.round(basePrice * 0.85)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSubscribe(false)}
                  className={`w-full flex items-center justify-between rounded-2xl px-4 py-3 border text-left transition-colors cursor-pointer ${
                    !subscribe
                      ? 'bg-white border-[#430C09]'
                      : 'bg-white/55 border-[#430C09]/12'
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold text-[#430C09]">One-time purchase</div>
                    <div className="text-[11px] text-[#430C09]/65">
                      Single shipment
                    </div>
                  </div>
                  <span className="text-sm font-bold text-[#430C09] tabular-nums">
                    ${basePrice}
                  </span>
                </button>
              </div>
            </div>
          ) : (
            /* Bag Tab */
            <div className="space-y-5">
              {orderConfirmed ? (
                <div className="rounded-[22px] bg-white p-6 text-center border border-[#430C09]/10">
                  <div className="w-12 h-12 rounded-full bg-[#803D2D] text-white flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="mt-4 font-display font-black text-2xl text-[#430C09]">
                    Order #{orderConfirmed} Confirmed
                  </h3>
                  <p className="mt-2 text-sm text-[#430C09]/75">
                    Thanks, {customerName}! Your chilled DONE shipment is being prepared and confirmation has been sent to {customerEmail}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setOrderConfirmed(null);
                      setTab('flavors');
                    }}
                    className="mt-5 rounded-full bg-[#430C09] text-white px-6 py-2.5 text-xs font-semibold hover:bg-[#5E1612] transition-colors cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="rounded-[22px] bg-white p-8 text-center border border-[#430C09]/10">
                  <ShoppingBag className="w-8 h-8 text-[#430C09]/40 mx-auto" />
                  <h3 className="mt-3 font-display font-bold text-xl text-[#430C09]">
                    Your bag is empty
                  </h3>
                  <p className="mt-1.5 text-xs text-[#430C09]/70">
                    Pick a flavor to start your gut-happy protein routine.
                  </p>
                  <button
                    type="button"
                    onClick={() => setTab('flavors')}
                    className="mt-5 rounded-full bg-[#430C09] text-white px-5 py-2.5 text-xs font-semibold hover:bg-[#5E1612] transition-colors cursor-pointer"
                  >
                    Browse Flavors
                  </button>
                </div>
              ) : (
                <>
                  {/* Free shipping progress */}
                  <div className="rounded-2xl bg-white p-4 border border-[#430C09]/10">
                    <div className="text-xs font-medium text-[#430C09]">
                      {remainingForFreeShipping === 0
                        ? 'You unlocked free chilled shipping.'
                        : `Add $${remainingForFreeShipping} more for free shipping.`}
                    </div>
                    <div className="mt-2 h-1.5 w-full rounded-full bg-[#FEF5EC] overflow-hidden">
                      <div
                        className="h-full bg-[#F36A74] transition-all duration-300"
                        style={{
                          width: `${Math.min(100, (subtotal / freeShippingTarget) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Line items */}
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.key}
                        className="flex items-center justify-between gap-3 rounded-2xl bg-white p-4 border border-[#430C09]/10"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: item.accentHex }}
                            />
                            <span className="text-sm font-bold text-[#430C09] truncate">
                              {item.flavorName}
                            </span>
                          </div>
                          <div className="mt-0.5 text-xs text-[#430C09]/65">
                            {item.packSize}-Pack · {item.subscribe ? 'Monthly (-15%)' : 'One-time'}
                          </div>
                          <div className="mt-1 text-xs font-semibold text-[#430C09] tabular-nums">
                            ${item.unitPrice * item.qty}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <div className="inline-flex items-center rounded-full border border-[#430C09]/15 bg-[#FEF5EC]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              aria-label={`Decrease quantity of ${item.flavorName}`}
                              className="w-8 h-8 flex items-center justify-center text-[#430C09] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-1.5 text-xs font-bold tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              aria-label={`Increase quantity of ${item.flavorName}`}
                              className="w-8 h-8 flex items-center justify-center text-[#430C09] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.flavorName}`}
                            className="p-2 text-[#430C09]/45 hover:text-[#D81F1A] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Checkout Form */}
                  {checkingOut && (
                    <form
                      onSubmit={handleCheckoutSubmit}
                      className="rounded-2xl bg-white p-4 border border-[#430C09]/12 space-y-3"
                    >
                      <div className="text-xs font-bold text-[#430C09]">
                        Express Shipping Details
                      </div>
                      <input
                        type="text"
                        required
                        placeholder="Full name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full rounded-xl border border-[#430C09]/15 bg-[#FEF5EC]/50 px-3.5 py-2.5 text-xs text-[#430C09] focus:outline-2 focus:outline-[#430C09]"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Email for receipt"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full rounded-xl border border-[#430C09]/15 bg-[#FEF5EC]/50 px-3.5 py-2.5 text-xs text-[#430C09] focus:outline-2 focus:outline-[#430C09]"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Delivery street address & ZIP"
                        value={customerAddress}
                        onChange={(e) => setCustomerAddress(e.target.value)}
                        className="w-full rounded-xl border border-[#430C09]/15 bg-[#FEF5EC]/50 px-3.5 py-2.5 text-xs text-[#430C09] focus:outline-2 focus:outline-[#430C09]"
                      />
                      <button
                        type="submit"
                        className="w-full rounded-full bg-[#430C09] text-white py-3 text-xs font-semibold hover:bg-[#5E1612] transition-colors cursor-pointer"
                      >
                        Place Order · ${subtotal}
                      </button>
                    </form>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* Sticky Drawer Footer */}
        {tab === 'flavors' ? (
          <div className="p-5 sm:p-6 border-t border-[#430C09]/10 bg-white">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full rounded-full bg-[#430C09] text-white py-3.5 px-6 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#5E1612] active:scale-[0.99] transition-all cursor-pointer"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <span className="tabular-nums">
                  Add {packSize}-Pack to Bag · ${finalPrice}
                </span>
              )}
            </button>
          </div>
        ) : (
          cart.length > 0 &&
          !orderConfirmed &&
          !checkingOut && (
            <div className="p-5 sm:p-6 border-t border-[#430C09]/10 bg-white space-y-3">
              <div className="flex items-center justify-between text-sm font-bold text-[#430C09]">
                <span>Subtotal</span>
                <span className="tabular-nums">${subtotal}</span>
              </div>
              <button
                type="button"
                onClick={() => setCheckingOut(true)}
                className="w-full rounded-full bg-[#430C09] text-white py-3.5 px-6 text-sm font-semibold hover:bg-[#5E1612] transition-colors cursor-pointer"
              >
                Checkout · ${subtotal}
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
};
