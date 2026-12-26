import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  formatCurrency,
  formatPackLabel,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from '../data/flavors';
import type { CartItem, OrderReceipt } from '../types/store';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'receipt';

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Card' | 'Cash on Delivery'>('Card');
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0;
  const shipping = qualifiesFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shipping;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  // Reset back to cart view when reopened after a receipt
  useEffect(() => {
    if (open && step === 'receipt' && items.length > 0) {
      setStep('cart');
      setReceipt(null);
    }
  }, [open, step, items.length]);

  // Escape key close & scroll lock
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = customerName.trim();
    const email = customerEmail.trim();
    const address = shippingAddress.trim();

    if (!name || !email || !address) {
      setFormError('Please fill out your full name, email, and delivery address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    const orderNum = `MNST-${Math.floor(1000 + Math.random() * 9000)}`;
    setReceipt({
      orderNumber: orderNum,
      placedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      customerName: name,
      customerEmail: email,
      shippingAddress: address,
      paymentMethod,
      items: items.map((i) => ({ ...i })),
      subtotal,
      shipping,
      total,
    });
    onClearCart();
    setStep('receipt');
  };

  const handleCloseDrawer = () => {
    if (step === 'receipt') {
      setStep('cart');
      setReceipt(null);
      setCustomerName('');
      setCustomerEmail('');
      setShippingAddress('');
    }
    setFormError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Cart">
      <div
        className="fixed inset-0 bg-surface-container-lowest/80 backdrop-blur-[2px]"
        onClick={handleCloseDrawer}
      />

      <aside className="relative z-10 w-full max-w-md h-full bg-surface-container border-l border-outline-variant flex flex-col">
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-outline-variant shrink-0">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => {
                  setFormError('');
                  setStep('cart');
                }}
                aria-label="Back to cart"
                className="inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container-high border border-outline-variant text-on-surface hover:border-primary transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <h2 className="font-headline text-2xl font-bold uppercase tracking-tight text-on-surface">
              {step === 'cart'
                ? 'Your Case Cart'
                : step === 'checkout'
                ? 'Checkout'
                : 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Close cart"
            className="inline-flex items-center justify-center w-10 h-10 bg-surface-container-high text-on-surface border border-outline-variant rounded hover:border-primary transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4">
          {step === 'cart' && (
            <>
              {items.length > 0 && (
                <div className="bg-surface-container-low border border-outline-variant rounded p-3 flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-on-surface-variant">
                      {remainingForFree === 0
                        ? 'Free cold-pack shipping unlocked'
                        : `Add ${formatCurrency(remainingForFree)} for free cold-pack shipping`}
                    </span>
                    <span className="font-mono text-primary tabular-nums">
                      {Math.round(progressPct)}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-[width] duration-200"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              )}

              {items.length === 0 ? (
                <div className="py-12 flex flex-col items-center text-center gap-2">
                  <p className="text-base font-semibold text-on-surface">Your cart is empty</p>
                  <p className="text-sm text-on-surface-variant max-w-xs">
                    Pick a flavor and pack size from the showcase or flavor grid to get started.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {items.map((item) => (
                    <div
                      key={item.key}
                      className="bg-surface-container-high border border-outline-variant rounded-md p-4 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-2.5 h-10 rounded-[2px] shrink-0"
                          style={{ backgroundColor: item.hexAccent }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-on-surface truncate">
                            {item.name}
                          </p>
                          <p className="font-mono text-xs text-on-surface-variant tabular-nums">
                            {formatPackLabel(item.pack)} · {formatCurrency(item.price)}
                          </p>
                          {item.detail && (
                            <p className="text-xs text-outline truncate mt-0.5">{item.detail}</p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-7 h-7 inline-flex items-center justify-center rounded bg-surface-container border border-outline-variant text-on-surface hover:border-primary cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="font-mono text-xs text-on-surface tabular-nums w-6 text-center">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-7 h-7 inline-flex items-center justify-center rounded bg-surface-container border border-outline-variant text-on-surface hover:border-primary cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="ml-1 w-7 h-7 inline-flex items-center justify-center rounded text-on-surface-variant hover:text-error cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="flex flex-col gap-4">
              {formError && (
                <div className="p-3 rounded bg-on-error/40 border border-error text-xs text-error">
                  {formError}
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <label htmlFor="checkout-name" className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full bg-surface-container-low border border-outline-variant rounded px-3 py-2.5 text-sm text-on-surface placeholder:text-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="checkout-email" className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Email Address
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full bg-surface-container-low border border-outline-variant rounded px-3 py-2.5 text-sm text-on-surface placeholder:text-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="checkout-address" className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Delivery Address
                </label>
                <textarea
                  id="checkout-address"
                  rows={2}
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="742 Evergreen Terrace, Suite 4B, Austin, TX 78701"
                  className="w-full bg-surface-container-low border border-outline-variant rounded px-3 py-2.5 text-sm text-on-surface placeholder:text-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary resize-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Payment Method
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(['Card', 'Cash on Delivery'] as const).map((method) => {
                    const active = paymentMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setPaymentMethod(method)}
                        className={`px-3 py-2.5 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-primary text-on-primary border-transparent'
                            : 'bg-surface-container-low text-on-surface border-outline-variant hover:border-primary'
                        }`}
                      >
                        {method}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-surface-container-low border border-outline-variant rounded p-4 flex flex-col gap-2 text-sm mt-2">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Items ({items.reduce((s, i) => s + i.qty, 0)})</span>
                  <span className="font-mono tabular-nums">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Cold-Pack Shipping</span>
                  <span className="font-mono tabular-nums">
                    {shipping === 0 ? 'FREE' : formatCurrency(shipping)}
                  </span>
                </div>
                <div className="flex justify-between font-semibold text-on-surface pt-2 border-t border-outline-variant">
                  <span>Total Due</span>
                  <span className="font-mono text-primary tabular-nums">{formatCurrency(total)}</span>
                </div>
              </div>
            </form>
          )}

          {step === 'receipt' && receipt && (
            <div className="flex flex-col gap-5 py-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-7 h-7 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-headline text-xl font-bold uppercase text-on-surface">
                    Order #{receipt.orderNumber} Confirmed
                  </p>
                  <p className="text-sm text-on-surface-variant mt-0.5">
                    Preparing cold-pack shipment · {receipt.placedAt}
                  </p>
                </div>
              </div>

              <div className="bg-surface-container-low border border-outline-variant rounded p-4 flex flex-col gap-2 text-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Delivery Summary
                </p>
                <p className="text-on-surface font-medium">{receipt.customerName}</p>
                <p className="text-on-surface-variant text-xs">{receipt.customerEmail}</p>
                <p className="text-on-surface-variant text-xs">{receipt.shippingAddress}</p>
                <p className="text-xs text-primary pt-1">Payment: {receipt.paymentMethod}</p>
              </div>

              <div className="bg-surface-container-low border border-outline-variant rounded p-4 flex flex-col gap-2.5 text-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Receipt
                </p>
                {receipt.items.map((item) => (
                  <div key={item.key} className="flex justify-between gap-2 text-xs">
                    <span className="text-on-surface">
                      {item.qty}× {item.name} ({formatPackLabel(item.pack)})
                    </span>
                    <span className="font-mono text-on-surface-variant tabular-nums shrink-0">
                      {formatCurrency(item.price * item.qty)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between pt-2 border-t border-outline-variant font-semibold">
                  <span className="text-on-surface">Total Paid</span>
                  <span className="font-mono text-primary tabular-nums">
                    {formatCurrency(receipt.total)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="px-6 py-5 border-t border-outline-variant bg-surface-container shrink-0 flex flex-col gap-4">
          {step === 'cart' && (
            <>
              <div className="flex items-center justify-between">
                <span className="text-base text-on-surface-variant">Subtotal</span>
                <span className="font-mono text-2xl font-bold text-primary tabular-nums">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => setStep('checkout')}
                className="w-full py-3 bg-primary text-on-primary rounded text-sm font-semibold uppercase tracking-wider hover:bg-primary-container transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Proceed to Checkout
              </button>
            </>
          )}

          {step === 'checkout' && (
            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3 bg-primary text-on-primary rounded text-sm font-semibold uppercase tracking-wider hover:bg-primary-container transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Place Order · {formatCurrency(total)}
            </button>
          )}

          {step === 'receipt' && (
            <button
              type="button"
              onClick={handleCloseDrawer}
              className="w-full py-3 bg-primary text-on-primary rounded text-sm font-semibold uppercase tracking-wider hover:bg-primary-container transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Continue Shopping
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
