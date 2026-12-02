import { FormEvent, useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatPKR, Product, ProductVariant } from '../data/catalog';
import { BotanicalVisual } from './BotanicalVisual';

export interface CartItem {
  key: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export interface ConfirmedOrder {
  orderNumber: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: 'COD' | 'Bank Transfer';
  total: number;
  itemsCount: number;
  createdAt: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onOrderConfirmed: (order: ConfirmedOrder) => void;
}

const FREE_SHIPPING_THRESHOLD = 2500;
const SHIPPING_FEE = 200;

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onOrderConfirmed,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Lahore');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'Bank Transfer'>('COD');
  const [errorMsg, setErrorMsg] = useState('');
  const [lastOrder, setLastOrder] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (items.length === 0 && step === 'checkout') {
      setStep('bag');
    }
  }, [items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.variant.price * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const amountRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setErrorMsg('Please enter your full name, phone number, and street address.');
      return;
    }
    setErrorMsg('');
    const orderNumber = `TNS-${Math.floor(1000 + Math.random() * 9000)}`;
    const confirmed: ConfirmedOrder = {
      orderNumber,
      customerName: name.trim(),
      phone: phone.trim(),
      city: city.trim(),
      address: `${address.trim()}${postalCode.trim() ? `, ${postalCode.trim()}` : ''}`,
      paymentMethod,
      total,
      itemsCount: items.reduce((sum, item) => sum + item.quantity, 0),
      createdAt: new Date().toLocaleDateString('en-PK', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };
    setLastOrder(confirmed);
    onOrderConfirmed(confirmed);
    setStep('confirmed');
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setStep('bag');
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={handleCloseDrawer}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      <div
        className="w-full max-w-md h-full bg-[#F9F8F6] border-l border-[#E4E0D8] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#E4E0D8] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to cart"
                className="p-1.5 -ml-1.5 rounded-md text-[#5A5F58] hover:text-[#181A17] hover:bg-[#F1EFEA] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-2xl font-semibold text-[#181A17]">
              {step === 'bag' ? 'Your Cart' : step === 'checkout' ? 'Delivery Details' : 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Close cart"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#5A5F58] hover:text-[#181A17] hover:bg-[#F1EFEA] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {step === 'bag' && items.length > 0 && (
          <div className="px-6 py-3 bg-[#F1EFEA] border-b border-[#E4E0D8]">
            <p className="text-xs text-[#383B35] mb-2">
              {amountRemaining === 0 ? (
                <span className="font-medium text-[#1E4231]">
                  You qualify for complimentary nationwide delivery across Pakistan.
                </span>
              ) : (
                <span>
                  Add <strong className="tabular-nums text-[#181A17]">{formatPKR(amountRemaining)}</strong> more for free nationwide delivery.
                </span>
              )}
            </p>
            <div className="h-1.5 w-full bg-[#DED9CE] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1E4231] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'bag' && (
            <>
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="w-12 h-12 rounded-full bg-[#EFECE6] flex items-center justify-center text-[#5A5F58] mb-4">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <p className="font-display text-xl font-semibold text-[#181A17]">Your cart is empty</p>
                  <p className="text-sm text-[#5A5F58] mt-1 max-w-xs">
                    Explore our cold-pressed Rosemary Hair Oil, Castor Oil, and Herbal Hair Tonic.
                  </p>
                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="mt-6 px-5 py-2.5 text-xs font-medium text-white bg-[#1E4231] rounded-lg hover:bg-[#163325] transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#E4E0D8]">
                  {items.map((item) => (
                    <li key={item.key} className="py-4 flex gap-4">
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#EFECE6] shrink-0 border border-[#E4E0D8]">
                        <BotanicalVisual product={item.product} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#181A17] leading-snug line-clamp-2">
                            {item.product.title}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.product.title}`}
                            className="p-1 text-[#7B7E77] hover:text-[#8B3A3A] transition-colors shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-xs text-[#5A5F58] mt-0.5">{item.variant.label}</p>
                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-[#DCD6CA] bg-white rounded-md h-8">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              aria-label="Decrease item quantity"
                              className="w-7 h-full flex items-center justify-center text-[#181A17] hover:bg-[#F1EFEA]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-medium tabular-nums">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              aria-label="Increase item quantity"
                              className="w-7 h-full flex items-center justify-center text-[#181A17] hover:bg-[#F1EFEA]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-[#181A17] tabular-nums">
                            {formatPKR(item.variant.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="cod-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-lg bg-[#FBEAEA] border border-[#E5B8B8] text-xs text-[#8B3A3A]">
                  {errorMsg}
                </div>
              )}
              <div>
                <label htmlFor="chk-name" className="block text-xs font-medium text-[#383B35] mb-1.5">
                  Full Name
                </label>
                <input
                  id="chk-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ayesha Siddiqui"
                  className="w-full h-10 px-3 text-sm bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#1E4231]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="chk-phone" className="block text-xs font-medium text-[#383B35] mb-1.5">
                    Mobile Number
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300-1234567"
                    className="w-full h-10 px-3 text-sm bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#1E4231]"
                  />
                </div>
                <div>
                  <label htmlFor="chk-city" className="block text-xs font-medium text-[#383B35] mb-1.5">
                    City
                  </label>
                  <select
                    id="chk-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#1E4231]"
                  >
                    <option value="Lahore">Lahore</option>
                    <option value="Karachi">Karachi</option>
                    <option value="Islamabad">Islamabad</option>
                    <option value="Rawalpindi">Rawalpindi</option>
                    <option value="Faisalabad">Faisalabad</option>
                    <option value="Multan">Multan</option>
                    <option value="Peshawar">Peshawar</option>
                    <option value="Other City">Other City (Pakistan)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="chk-address" className="block text-xs font-medium text-[#383B35] mb-1.5">
                  Delivery Address
                </label>
                <textarea
                  id="chk-address"
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House / Flat, Street, Sector or Block"
                  className="w-full p-3 text-sm bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#1E4231]"
                />
              </div>

              <div>
                <label htmlFor="chk-postal" className="block text-xs font-medium text-[#383B35] mb-1.5">
                  Postal Code (Optional)
                </label>
                <input
                  id="chk-postal"
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="54000"
                  className="w-full h-10 px-3 text-sm bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#1E4231]"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#383B35] mb-2">Payment Method</span>
                <div className="grid grid-cols-2 gap-2.5">
                  {(['COD', 'Bank Transfer'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2.5 px-3 text-xs font-medium rounded-lg border text-left transition-colors ${
                        paymentMethod === method
                          ? 'bg-[#1E4231] text-white border-[#1E4231]'
                          : 'bg-white text-[#181A17] border-[#DCD6CA] hover:border-[#1E4231]'
                      }`}
                    >
                      {method === 'COD' ? 'Cash on Delivery (COD)' : 'Bank Transfer / IBFT'}
                    </button>
                  ))}
                </div>
              </div>
            </form>
          )}

          {step === 'confirmed' && lastOrder && (
            <div className="py-6 space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#1E4231] shrink-0 mt-0.5" />
                <div>
                  <p className="text-base font-semibold text-[#181A17]">
                    Order #{lastOrder.orderNumber} Confirmed — Preparing Shipment
                  </p>
                  <p className="text-xs text-[#5A5F58] mt-1">
                    Dispatch confirmation will be sent to {lastOrder.phone} prior to courier pickup.
                  </p>
                </div>
              </div>

              <div className="bg-white border border-[#E4E0D8] rounded-xl p-4 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#5A5F58]">Recipient</span>
                  <span className="font-medium text-[#181A17]">{lastOrder.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5A5F58]">Destination</span>
                  <span className="font-medium text-[#181A17] text-right max-w-[200px]">
                    {lastOrder.address}, {lastOrder.city}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5A5F58]">Payment</span>
                  <span className="font-medium text-[#181A17]">{lastOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#E4E0D8] text-sm">
                  <span className="font-medium text-[#181A17]">Total Payable</span>
                  <span className="font-semibold text-[#1E4231] tabular-nums">{formatPKR(lastOrder.total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseDrawer}
                className="w-full py-2.5 px-4 text-xs font-medium text-white bg-[#1E4231] rounded-lg hover:bg-[#163325] transition-colors"
              >
                Return to Storefront
              </button>
            </div>
          )}
        </div>

        {/* Footer Summary */}
        {step !== 'confirmed' && items.length > 0 && (
          <div className="px-6 py-5 bg-white border-t border-[#E4E0D8] space-y-3">
            <div className="space-y-1.5 text-xs text-[#5A5F58]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#181A17] font-medium">{formatPKR(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Nationwide Delivery</span>
                <span className="tabular-nums text-[#181A17] font-medium">
                  {shipping === 0 ? 'Free' : formatPKR(shipping)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E4E0D8] text-sm font-semibold text-[#181A17]">
                <span>Total</span>
                <span className="tabular-nums">{formatPKR(total)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full h-11 px-5 rounded-lg text-sm font-medium text-white bg-[#1E4231] hover:bg-[#163325] transition-colors"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="cod-checkout-form"
                className="w-full h-11 px-5 rounded-lg text-sm font-medium text-white bg-[#1E4231] hover:bg-[#163325] transition-colors"
              >
                Place Order ({paymentMethod}) — {formatPKR(total)}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
