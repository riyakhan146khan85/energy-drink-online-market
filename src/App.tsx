import { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { FlavorGrid } from './components/FlavorGrid';
import { Header } from './components/Header';
import { HeroStage } from './components/HeroStage';
import { PriceMatrix } from './components/PriceMatrix';
import { VarietyDrop } from './components/VarietyDrop';
import { FLAVORS, getFlavorById, VARIETY_CASE_PRICE } from './data/flavors';
import type { CartItem, FlavorId, LineupFilter, PackSize } from './types/store';

const CART_STORAGE_KEY = 'monster-storefront-cart-v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeFlavorId, setActiveFlavorId] = useState<FlavorId>('og');
  const [activePack, setActivePack] = useState<PackSize>(24);
  const [activeFilter, setActiveFilter] = useState<LineupFilter>('all');
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  const activeFlavor = getFlavorById(activeFlavorId) ?? FLAVORS[0];
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleAddToCart = (flavorId: FlavorId, pack: PackSize) => {
    const f = getFlavorById(flavorId);
    const key = `${flavorId}-${pack}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) => (item.key === key ? { ...item, qty: item.qty + 1 } : item));
      }
      return [
        ...prev,
        {
          key,
          flavorId,
          pack,
          qty: 1,
          name: f.name,
          price: f.prices[pack],
          hexAccent: f.hexAccent,
        },
      ];
    });
    setCartOpen(true);
  };

  const handleAddVariety = (slots: FlavorId[]) => {
    const detail = slots.map((id) => `8× ${getFlavorById(id).name}`).join(' · ');
    const key = `variety-${slots.join('-')}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) => (item.key === key ? { ...item, qty: item.qty + 1 } : item));
      }
      return [
        ...prev,
        {
          key,
          flavorId: 'variety',
          pack: 24,
          qty: 1,
          name: '24-Can Variety Drop',
          detail,
          price: VARIETY_CASE_PRICE,
          hexAccent: '#B0F331',
        },
      ];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleSpotlight = (id: FlavorId) => {
    setActiveFlavorId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-background text-on-background">
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main className="flex-1">
        <HeroStage
          activeFlavor={activeFlavor}
          activePack={activePack}
          onSelectFlavor={setActiveFlavorId}
          onSelectPack={setActivePack}
          onAddToCart={handleAddToCart}
        />

        <FlavorGrid
          activeFlavorId={activeFlavorId}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onSpotlight={handleSpotlight}
          onQuickAdd={handleAddToCart}
        />

        <PriceMatrix activeFlavorId={activeFlavorId} onSpotlight={handleSpotlight} />

        <VarietyDrop onAddVariety={handleAddVariety} />
      </main>

      <footer className="border-t border-outline-variant bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4">
          <span className="text-sm text-on-surface-variant">
            Monster Energy Storefront · 16 fl oz Cold-Shipped Direct
          </span>
          <span className="font-mono text-xs text-outline uppercase">
            Prices in USD · 150–160mg Caffeine / Can
          </span>
        </div>
      </footer>

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}
