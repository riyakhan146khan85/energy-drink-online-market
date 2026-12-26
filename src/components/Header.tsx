import { ShoppingBag } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-surface-container-lowest/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="w-2.5 h-6 bg-primary rounded-[2px] shrink-0" aria-hidden="true" />
          <span className="font-headline text-xl font-bold uppercase tracking-wider text-on-surface">
            Monster Energy
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          <a
            href="#flavors"
            className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Flavors
          </a>
          <a
            href="#price-matrix"
            className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Price Matrix
          </a>
          <a
            href="#drops"
            className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Variety Drop
          </a>
        </nav>

        <button
          type="button"
          onClick={onOpenCart}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-surface-container-high text-on-surface border border-outline-variant rounded text-sm font-semibold uppercase tracking-wider transition-colors duration-150 hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Cart</span>
          <span className="px-2 py-0.5 rounded-full bg-primary text-on-primary font-mono text-xs font-bold leading-none tabular-nums">
            {cartCount}
          </span>
        </button>
      </div>
    </header>
  );
}
