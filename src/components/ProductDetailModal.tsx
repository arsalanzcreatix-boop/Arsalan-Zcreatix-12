import { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShieldCheck, Star, Truck, X } from 'lucide-react';
import { formatPKR, Product, ProductVariant } from '../data/catalog';
import { BotanicalVisual } from './BotanicalVisual';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
}

export function ProductDetailModal({ product, onClose, onAddToCart }: ProductDetailModalProps) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'ingredients' | 'ritual' | 'reviews'>('ingredients');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedVariantIdx(0);
    setQuantity(1);
    setActiveTab('ingredients');
    setJustAdded(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const variant = product.variants[selectedVariantIdx] ?? product.variants[0];

  const handleAdd = () => {
    if (!variant.inStock) return;
    onAddToCart(product, variant, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4 md:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F9F8F6] border border-[#E4E0D8] rounded-xl shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 border border-[#E4E0D8] flex items-center justify-center text-[#181A17] hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4231]"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Studio Product Stage */}
        <div className="md:col-span-6 bg-[#EFECE6] md:sticky md:top-0 aspect-[4/3] md:aspect-auto md:min-h-[480px] group">
          <BotanicalVisual product={product} priority />
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#5A5F58] mb-2">
              <span>{product.vendor}</span>
              <span aria-hidden="true">·</span>
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className={variant.inStock ? 'text-[#1E4231] font-medium' : 'text-[#8B3A3A] font-medium'}>
                {variant.inStock ? 'In Stock' : 'Restocking Soon'}
              </span>
            </div>

            <h2 id="pdp-title" className="font-display text-2xl md:text-3xl font-semibold text-[#181A17] leading-tight text-balance">
              {product.title}
            </h2>
            <p className="text-sm text-[#5A5F58] mt-1.5">{product.subtitle}</p>

            {/* Rating & Reviews */}
            <div className="flex items-center gap-2 mt-3 text-xs text-[#5A5F58]">
              <div className="flex items-center gap-0.5 text-[#9A6B2F]" aria-label={`Rated ${product.rating} out of 5`}>
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-3.5 h-3.5 ${idx < Math.round(product.rating) ? 'fill-[#9A6B2F]' : 'text-[#D6D0C4]'}`}
                  />
                ))}
              </div>
              <span className="tabular-nums font-medium text-[#181A17]">{product.rating.toFixed(1)}</span>
              <span className="tabular-nums">
                ({product.reviewCount} {product.reviewCount === 1 ? 'review' : 'reviews'})
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mt-4 pb-5 border-b border-[#E4E0D8]">
              <span className="text-2xl font-semibold text-[#181A17] tabular-nums">
                {formatPKR(variant.price)}
              </span>
              {variant.compareAtPrice && variant.compareAtPrice > variant.price && (
                <>
                  <span className="text-sm text-[#7B7E77] line-through tabular-nums">
                    {formatPKR(variant.compareAtPrice)}
                  </span>
                  <span className="text-xs font-medium text-[#9A6B2F]">
                    Save {formatPKR(variant.compareAtPrice - variant.price)}
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-sm leading-relaxed text-[#383B35] mt-5">{product.description}</p>

            {/* Variant Selector */}
            <div className="mt-5">
              <span className="block text-xs font-medium text-[#5A5F58] mb-2">Size / Pack</span>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v, idx) => {
                  const selected = idx === selectedVariantIdx;
                  return (
                    <button
                      key={v.label}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4231] ${
                        selected
                          ? 'bg-[#1E4231] text-white border-[#1E4231]'
                          : 'bg-white text-[#181A17] border-[#DCD6CA] hover:border-[#1E4231]'
                      }`}
                    >
                      {v.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-6 flex items-center gap-3">
              <div className="inline-flex items-center border border-[#DCD6CA] bg-white rounded-lg h-11">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-full flex items-center justify-center text-[#181A17] hover:bg-[#F1EFEA] rounded-l-lg transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-full flex items-center justify-center text-[#181A17] hover:bg-[#F1EFEA] rounded-r-lg transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                disabled={!variant.inStock}
                onClick={handleAdd}
                className="flex-1 h-11 px-5 rounded-lg text-sm font-medium text-white bg-[#1E4231] hover:bg-[#163325] disabled:bg-[#C6C2B8] disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4231] focus-visible:ring-offset-2"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart</span>
                  </>
                ) : variant.inStock ? (
                  <span>Add to Cart — {formatPKR(variant.price * quantity)}</span>
                ) : (
                  <span>Currently Sold Out</span>
                )}
              </button>
            </div>

            {/* Trust Notes */}
            <div className="mt-4 grid grid-cols-2 gap-3 pt-4 border-t border-[#E4E0D8] text-xs text-[#5A5F58]">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#1E4231] shrink-0" />
                <span>Cash on Delivery across Pakistan</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#1E4231] shrink-0" />
                <span>100% Pure Cold-Pressed Batch</span>
              </div>
            </div>
          </div>

          {/* Detail Tabs: Ingredients / Ritual / Reviews */}
          <div className="pt-4 border-t border-[#E4E0D8]">
            <div className="flex items-center gap-1 p-1 bg-[#EFECE6] rounded-lg w-fit mb-4">
              {(['ingredients', 'ritual', 'reviews'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap capitalize ${
                    activeTab === tab
                      ? 'bg-white text-[#181A17] shadow-xs'
                      : 'text-[#5A5F58] hover:text-[#181A17]'
                  }`}
                >
                  {tab === 'reviews' ? `Reviews (${product.reviews.length})` : tab}
                </button>
              ))}
            </div>

            {activeTab === 'ingredients' && (
              <ul className="space-y-1.5 text-xs text-[#383B35]">
                {product.ingredients.map((ing) => (
                  <li key={ing} className="flex items-center gap-2">
                    <span className="text-[#1E4231]">—</span>
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeTab === 'ritual' && (
              <p className="text-xs leading-relaxed text-[#383B35]">{product.ritual}</p>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-3">
                {product.reviews.length === 0 ? (
                  <p className="text-xs text-[#5A5F58]">
                    Verified buyer reviews for this batch are published after first delivery confirmation.
                  </p>
                ) : (
                  product.reviews.map((rev) => (
                    <div key={rev.id} className="pb-3 border-b border-[#E4E0D8] last:border-0 last:pb-0">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-medium text-[#181A17]">
                          {rev.author} · {rev.city}
                        </span>
                        <span className="text-[#7B7E77]">{rev.date}</span>
                      </div>
                      <p className="text-xs text-[#383B35] leading-relaxed">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
