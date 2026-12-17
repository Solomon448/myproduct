import { useEffect, useState } from 'react';
import { AttributeMarquee } from './components/AttributeMarquee';
import { BenefitsBento } from './components/BenefitsBento';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  BentoDetailModal,
  CartItem,
  ShopDrawer,
  StoryModal,
  VideoModal,
} from './components/ModalsAndDrawers';
import { BentoDetail, FlavorId } from './data/doneData';

export default function App() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [bentoDetail, setBentoDetail] = useState<BentoDetail | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<'flavors' | 'bag'>('flavors');
  const [selectedFlavorId, setSelectedFlavorId] = useState<FlavorId>('salted-caramel');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [socialToast, setSocialToast] = useState<string | null>(null);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setVideoOpen(false);
        setStoryOpen(false);
        setBentoDetail(null);
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleOpenFlavorShop = (flavorId: FlavorId = 'salted-caramel') => {
    setSelectedFlavorId(flavorId);
    setDrawerTab('flavors');
    setDrawerOpen(true);
  };

  const handleOpenBag = () => {
    setDrawerTab('bag');
    setDrawerOpen(true);
  };

  const handleAddToCart = (item: Omit<CartItem, 'key' | 'qty'>) => {
    const key = `${item.flavorId}-${item.packSize}-${item.subscribe ? 'sub' : 'once'}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, key, qty: 1 }];
    });
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const handleSocialClick = (network: string) => {
    setSocialToast(`@drinkdone on ${network}`);
    window.setTimeout(() => setSocialToast(null), 2600);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FEF5EC] text-[#430C09]">
      <main className="flex-1">
        <HeroSection
          onPlayVideo={() => setVideoOpen(true)}
          onSelectFlavor={(id) => handleOpenFlavorShop(id)}
        >
          <Header
            cartCount={cartCount}
            onOpenStory={() => setStoryOpen(true)}
            onOpenFlavors={() => handleOpenFlavorShop('salted-caramel')}
            onOpenCart={handleOpenBag}
            onSocialClick={handleSocialClick}
          />
        </HeroSection>

        <AttributeMarquee />

        <BenefitsBento onSelectBento={(detail) => setBentoDetail(detail)} />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#430C09]/8 bg-[#FEF5EC] py-7">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#430C09]/65">
          <div className="flex items-center gap-3">
            <span className="font-condensed font-extrabold text-base text-[#430C09] tracking-tight">
              DONE
            </span>
            <span>·</span>
            <span>© 2026 DONE Nutrition</span>
          </div>

          <div className="flex items-center gap-6 font-medium">
            <button
              type="button"
              onClick={() => setStoryOpen(true)}
              className="hover:text-[#430C09] transition-colors cursor-pointer"
            >
              Our story
            </button>
            <button
              type="button"
              onClick={() => handleOpenFlavorShop('salted-caramel')}
              className="hover:text-[#430C09] transition-colors cursor-pointer"
            >
              Our flavors
            </button>
            <a href="#benefits" className="hover:text-[#430C09] transition-colors">
              Benefits
            </a>
          </div>
        </div>
      </footer>

      {/* Social Handle Toast */}
      {socialToast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 rounded-full bg-[#430C09] text-white px-5 py-2.5 text-xs font-medium shadow-lg"
        >
          Follow {socialToast}
        </div>
      )}

      {/* Interactive Modals & Shop Drawer */}
      <VideoModal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        onShopFlavor={(id) => handleOpenFlavorShop(id)}
      />

      <StoryModal
        open={storyOpen}
        onClose={() => setStoryOpen(false)}
        onOpenFlavors={() => handleOpenFlavorShop('salted-caramel')}
      />

      <BentoDetailModal
        detail={bentoDetail}
        onClose={() => setBentoDetail(null)}
        onShopFlavor={(id) => handleOpenFlavorShop(id)}
      />

      <ShopDrawer
        open={drawerOpen}
        initialTab={drawerTab}
        selectedFlavorId={selectedFlavorId}
        onSelectFlavorId={setSelectedFlavorId}
        cart={cart}
        onAddToCart={handleAddToCart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}
