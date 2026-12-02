import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Menu,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Star,
  User,
  X,
} from 'lucide-react';
import {
  CollectionKey,
  COLLECTIONS,
  formatPKR,
  HERO_IMAGE_PATH,
  Product,
  PRODUCTS,
  ProductVariant,
} from './data/catalog';
import { BotanicalVisual } from './components/BotanicalVisual';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, CartItem, ConfirmedOrder } from './components/CartDrawer';
import { InfoModal } from './components/InfoModal';

type AvailabilityFilter = 'all' | 'in-stock' | 'on-sale';
type PriceFilter = 'all' | 'under-1200' | '1200-2000' | 'over-2000';
type SortOption = 'best-selling' | 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'alpha-asc';

const STORAGE_CART_KEY = 'tns_cart_v1';
const STORAGE_ORDERS_KEY = 'tns_orders_v1';
const STORAGE_USER_KEY = 'tns_user_email_v1';

export default function App() {
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activeCollection, setActiveCollection] = useState<CollectionKey>('hair-oil');
  const [searchQuery, setSearchQuery] = useState('');
  const [availability, setAvailability] = useState<AvailabilityFilter>('all');
  const [priceRange, setPriceRange] = useState<PriceFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('best-selling');

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeInfoDoc, setActiveInfoDoc] = useState<string | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CART_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<ConfirmedOrder[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_ORDERS_KEY);
      return raw ? (JSON.parse(raw) as ConfirmedOrder[]) : [];
    } catch {
      return [];
    }
  });

  const [userEmail, setUserEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_USER_KEY);
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      if (userEmail) {
        localStorage.setItem(STORAGE_USER_KEY, userEmail);
      } else {
        localStorage.removeItem(STORAGE_USER_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [userEmail]);

  const currentCollectionMeta = useMemo(() => {
    if (activeCollection === 'all') {
      return {
        key: 'all' as const,
        label: 'All Botanicals',
        shortLabel: 'All Products',
        heading: 'Complete Apothecary Collection',
        description:
          'Every cold-pressed hair oil, organic herbal tea, essential oil, and probiotic food crafted by The Nature’s Store.',
      };
    }
    return COLLECTIONS.find((c) => c.key === activeCollection) ?? COLLECTIONS[0];
  }, [activeCollection]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matches = PRODUCTS.filter((p) => {
      if (activeCollection !== 'all' && p.collection !== activeCollection) return false;
      if (availability === 'in-stock' && !p.inStock) return false;
      if (availability === 'on-sale' && !p.onSale) return false;

      if (priceRange === 'under-1200' && p.price >= 1200) return false;
      if (priceRange === '1200-2000' && (p.price < 1200 || p.price > 2000)) return false;
      if (priceRange === 'over-2000' && p.price <= 2000) return false;

      if (query) {
        const hay = `${p.title} ${p.subtitle} ${p.categoryLabel} ${p.description} ${p.ingredients.join(' ')}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    const sorted = [...matches];
    sorted.sort((a, b) => {
      switch (sortBy) {
        case 'best-selling':
          return a.bestSellingRank - b.bestSellingRank;
        case 'featured':
          return b.reviewCount - a.reviewCount;
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating || b.reviewCount - a.reviewCount;
        case 'alpha-asc':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

    return sorted;
  }, [activeCollection, availability, priceRange, searchQuery, sortBy]);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product, variant: ProductVariant, quantity = 1) => {
    if (!variant.inStock) return;
    const key = `${product.id}::${variant.label}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: Math.min(10, item.quantity + quantity) } : item
        );
      }
      return [...prev, { key, product, variant, quantity }];
    });
    setRecentlyAddedId(product.id);
    setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleOrderConfirmed = (order: ConfirmedOrder) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const selectCollectionAndScroll = (key: CollectionKey) => {
    setActiveCollection(key);
    setAvailability('all');
    setPriceRange('all');
    setMobileMenuOpen(false);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setAvailability('all');
    setPriceRange('all');
    setSortBy('best-selling');
  };

  const hasActiveFilters = searchQuery.trim() !== '' || availability !== 'all' || priceRange !== 'all';

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6] text-[#181A17]">
      {/* Slim Dismissible Announcement Banner (<= 36px) */}
      {!bannerDismissed && (
        <div className="h-9 bg-[#1E4231] text-white px-4 flex items-center justify-center relative text-xs">
          <p className="truncate pr-8">
            Free delivery across Pakistan on orders over Rs. 2,500 · Cash on Delivery available
          </p>
          <button
            type="button"
            onClick={() => setBannerDismissed(true)}
            aria-label="Dismiss announcement"
            className="absolute right-3 p-1 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#F9F8F6]/95 backdrop-blur-sm border-b border-[#E4E0D8]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveCollection('hair-oil');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-2xl font-semibold tracking-tight text-[#181A17] whitespace-nowrap shrink-0"
          >
            The Nature&apos;s Store
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5A5F58]" aria-label="Primary collections">
            {(
              [
                { key: 'hair-oil', label: 'Hair Oil' },
                { key: 'herbal-tea', label: 'Herbal Tea' },
                { key: 'face-body', label: 'Face & Body' },
                { key: 'essential-oils', label: 'Essential Oils' },
                { key: 'bundles', label: 'Bundles' },
              ] as const
            ).map((nav) => {
              const isActive = activeCollection === nav.key;
              return (
                <button
                  key={nav.key}
                  type="button"
                  onClick={() => selectCollectionAndScroll(nav.key)}
                  className={`py-1 border-b transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#181A17] border-[#1E4231]'
                      : 'border-transparent hover:text-[#181A17] hover:border-[#C8C0AE]'
                  }`}
                >
                  {nav.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="px-4 py-2 text-xs font-medium text-white bg-[#1E4231] hover:bg-[#163325] rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4231] focus-visible:ring-offset-2"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="tabular-nums">Cart ({totalCartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-[#DCD6CA] bg-white text-[#181A17]"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E4E0D8] bg-white px-4 py-4 space-y-2">
            {COLLECTIONS.map((col) => (
              <button
                key={col.key}
                type="button"
                onClick={() => selectCollectionAndScroll(col.key)}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  activeCollection === col.key
                    ? 'bg-[#EFECE6] text-[#1E4231]'
                    : 'text-[#383B35] hover:bg-[#F9F8F6]'
                }`}
              >
                {col.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Section 1: Storefront Editorial Hero */}
        <section className="border-b border-[#E4E0D8] bg-[#F4F1EA]">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium text-[#5A5F58] tracking-wide mb-3">
                Collection: {currentCollectionMeta.label} · Cold-Pressed in Small Batches
              </p>
              <h1
                className="font-display font-semibold text-[#181A17] leading-[1.06] tracking-tight text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
              >
                {currentCollectionMeta.heading}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#454942] max-w-xl">
                {currentCollectionMeta.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#catalog"
                  className="px-6 py-3 text-sm font-medium text-white bg-[#1E4231] hover:bg-[#163325] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Shop Collection
                </a>
                <button
                  type="button"
                  onClick={() => {
                    const kit = PRODUCTS.find((p) => p.id === 'regrowth-champion-kit');
                    if (kit) setSelectedProduct(kit);
                  }}
                  className="px-4 py-3 text-sm font-medium text-[#181A17] hover:text-[#1E4231] underline underline-offset-4 decoration-[#C8C0AE] hover:decoration-[#1E4231] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Regrowth Champion Kit
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E0DBD0] grid grid-cols-3 gap-4 text-xs">
                <div>
                  <p className="font-semibold text-[#181A17] tabular-nums">237+ Reviews</p>
                  <p className="text-[#5A5F58] mt-0.5">Rosemary Hair Oil</p>
                </div>
                <div>
                  <p className="font-semibold text-[#181A17]">100% Pure</p>
                  <p className="text-[#5A5F58] mt-0.5">Zero Mineral Oil</p>
                </div>
                <div>
                  <p className="font-semibold text-[#181A17]">Nationwide COD</p>
                  <p className="text-[#5A5F58] mt-0.5">Easy 14-Day Returns</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="w-full h-full min-h-[280px] aspect-[4/3] lg:aspect-auto rounded-xl overflow-hidden bg-[#E7E2D7] border border-[#DFD9CC]">
                {!heroImgFailed ? (
                  <img
                    src={HERO_IMAGE_PATH}
                    alt="Cold-pressed Rosemary Hair Oil and botanical seeds on travertine stone"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 text-center">
                    <p className="font-display text-2xl text-[#1E4231]">The Nature&apos;s Store Apothecary</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Main Collection Catalog */}
        <section id="catalog" className="max-w-[1240px] mx-auto px-4 sm:px-6 py-12 md:py-16">
          {/* Category Switcher Row */}
          <div className="flex items-center justify-between gap-4 flex-wrap pb-6 border-b border-[#E4E0D8]">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
              {(
                [
                  { key: 'hair-oil', label: 'Hair Oil (17)' },
                  { key: 'herbal-tea', label: 'Herbal Tea' },
                  { key: 'matcha', label: 'MATCHA' },
                  { key: 'face-body', label: 'Face & Body' },
                  { key: 'essential-oils', label: 'Essential Oils' },
                  { key: 'hormonal-superfoods', label: 'Super Foods' },
                  { key: 'food-probiotics', label: 'Probiotics' },
                  { key: 'pain-relief', label: 'Pain Relief' },
                  { key: 'bundles', label: 'Bundles' },
                  { key: 'all', label: 'All Products' },
                ] as const
              ).map((tab) => {
                const active = activeCollection === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveCollection(tab.key)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#1E4231] text-white'
                        : 'bg-[#EFECE6] text-[#454942] hover:bg-[#E4E0D8] hover:text-[#181A17]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setActiveInfoDoc('account')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A5F58] hover:text-[#181A17] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              <span>{userEmail ? userEmail : 'Log in'}</span>
            </button>
          </div>

          {/* Search, Filter & Sort Toolbar */}
          <div className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E4E0D8]">
            <div className="flex flex-wrap items-center gap-3">
              {/* Search */}
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-[#7B7E77] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search hair oils, rosemary, castor..."
                  aria-label="Search products"
                  className="w-full h-10 pl-9 pr-3 text-xs bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#1E4231]"
                />
              </div>

              {/* Filter: Availability */}
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#5A5F58] hidden sm:block" />
                <label htmlFor="filter-availability" className="text-xs text-[#5A5F58] whitespace-nowrap">
                  Availability:
                </label>
                <select
                  id="filter-availability"
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value as AvailabilityFilter)}
                  className="h-10 px-3 text-xs bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#1E4231]"
                >
                  <option value="all">All</option>
                  <option value="in-stock">In stock</option>
                  <option value="on-sale">On sale</option>
                </select>
              </div>

              {/* Filter: Price */}
              <div className="flex items-center gap-2">
                <label htmlFor="filter-price" className="text-xs text-[#5A5F58] whitespace-nowrap">
                  Price:
                </label>
                <select
                  id="filter-price"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value as PriceFilter)}
                  className="h-10 px-3 text-xs bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#1E4231]"
                >
                  <option value="all">All prices</option>
                  <option value="under-1200">Under Rs. 1,200</option>
                  <option value="1200-2000">Rs. 1,200 – Rs. 2,000</option>
                  <option value="over-2000">Above Rs. 2,000</option>
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-medium text-[#1E4231] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
                >
                  Clear filters
                </button>
              )}
            </div>

            <div className="flex items-center justify-between lg:justify-end gap-5">
              <div className="flex items-center gap-2">
                <label htmlFor="sort-by" className="text-xs text-[#5A5F58] whitespace-nowrap">
                  Sort by:
                </label>
                <select
                  id="sort-by"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-10 px-3 text-xs bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#1E4231]"
                >
                  <option value="best-selling">Best selling</option>
                  <option value="featured">Most reviewed</option>
                  <option value="price-asc">Price, low to high</option>
                  <option value="price-desc">Price, high to low</option>
                  <option value="rating">Highest rated</option>
                  <option value="alpha-asc">Alphabetically, A–Z</option>
                </select>
              </div>

              <span className="text-xs text-[#5A5F58] tabular-nums whitespace-nowrap">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
              </span>
            </div>
          </div>

          {/* 3-Column Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-display text-2xl font-semibold text-[#181A17]">
                No matching botanical products found
              </p>
              <p className="text-sm text-[#5A5F58] mt-1.5">
                Try clearing your price filter or searching for another ingredient.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 px-5 py-2.5 text-xs font-medium text-white bg-[#1E4231] rounded-lg hover:bg-[#163325] transition-colors"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
              {filteredProducts.map((product, index) => {
                const defaultVariant = product.variants[0];
                const isJustAdded = recentlyAddedId === product.id;

                return (
                  <article
                    key={product.id}
                    className="group flex flex-col justify-between bg-white border border-[#E4E0D8] rounded-xl overflow-hidden transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(24,26,23,0.06)]"
                  >
                    <div>
                      {/* 4:3 Neutral Studio Image Frame */}
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="block w-full aspect-[4/3] bg-[#EFECE6] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E4231] cursor-pointer"
                        aria-label={`View details for ${product.title}`}
                      >
                        <BotanicalVisual product={product} priority={index < 3} />
                      </button>

                      {/* Clean Card Content */}
                      <div className="p-5 pb-4">
                        {/* Quiet unboxed metadata line — zero pills */}
                        <div className="flex items-center justify-between gap-2 text-xs text-[#5A5F58] mb-1.5">
                          <span className="truncate">
                            {product.vendor} · {product.categoryLabel}
                          </span>
                          {product.onSale ? (
                            <span className="font-medium text-[#9A6B2F] shrink-0">Sale</span>
                          ) : !product.inStock ? (
                            <span className="font-medium text-[#8B3A3A] shrink-0">Sold Out</span>
                          ) : null}
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className="text-left block w-full cursor-pointer"
                        >
                          <h3 className="text-base font-semibold text-[#181A17] leading-snug group-hover:text-[#1E4231] transition-colors line-clamp-2 min-h-[2.75rem]">
                            {product.title}
                          </h3>
                        </button>

                        {/* Ratings */}
                        <div className="flex items-center gap-1.5 mt-2 text-xs text-[#5A5F58]">
                          <div className="flex items-center gap-0.5 text-[#9A6B2F]">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < Math.round(product.rating) ? 'fill-[#9A6B2F]' : 'text-[#DCD6CA]'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="tabular-nums">
                            {product.reviewCount > 0 ? `(${product.reviewCount})` : 'New batch'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Price & Quick Add Footer */}
                    <div className="px-5 pb-5 pt-3 border-t border-[#F1EFEA] flex items-center justify-between gap-3">
                      <div className="flex items-baseline gap-2 min-w-0">
                        <span className="text-[15px] font-semibold text-[#181A17] tabular-nums whitespace-nowrap">
                          {product.isFromPrice ? `From ${formatPKR(product.price)}` : formatPKR(product.price)}
                        </span>
                        {product.compareAtPrice && product.compareAtPrice > product.price && (
                          <span className="text-xs text-[#7B7E77] line-through tabular-nums whitespace-nowrap">
                            {formatPKR(product.compareAtPrice)}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        disabled={!product.inStock}
                        onClick={() => handleAddToCart(product, defaultVariant, 1)}
                        className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4231] ${
                          !product.inStock
                            ? 'bg-[#EFECE6] text-[#8B8E87] cursor-not-allowed'
                            : isJustAdded
                            ? 'bg-[#1E4231] text-white'
                            : 'bg-[#F1EFEA] text-[#181A17] hover:bg-[#1E4231] hover:text-white'
                        }`}
                      >
                        {!product.inStock ? 'Sold Out' : isJustAdded ? (
                          <span className="inline-flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" /> Added
                          </span>
                        ) : (
                          'Add to Cart'
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Section 3: Botanical Craftsmanship & Verified Buyer Proof */}
        <section className="border-t border-[#E4E0D8] bg-[#F1EFEA]">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-14 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#5A5F58] mb-2">Cold-Pressed Standard</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#181A17] leading-tight text-balance">
                Unrefined Seeds, Small Batches, Transparent Labels
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#454942]">
                Every oil in our Hair Care collection—from our flagship Rosemary Hair Oil to 100% pure Kalonji
                (Black Seed) and Flaxseed Oils—is cold-pressed without hexane or mineral oil fillers and bottled
                in UV-protective amber glass for potency across Pakistan&apos;s climate.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setActiveInfoDoc('blogs')}
                  className="px-4 py-2 text-xs font-medium text-[#181A17] bg-white border border-[#DCD6CA] rounded-lg hover:border-[#1E4231] transition-colors cursor-pointer"
                >
                  Read Hair Ritual Guides
                </button>
                <button
                  type="button"
                  onClick={() => setActiveInfoDoc('wholesale')}
                  className="px-4 py-2 text-xs font-medium text-[#5A5F58] hover:text-[#181A17] transition-colors cursor-pointer"
                >
                  Wholesale Market Inquiry
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-6 bg-white border border-[#E4E0D8] rounded-xl">
                <div className="flex items-center gap-0.5 text-[#9A6B2F] mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#9A6B2F]" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-[#2C2F29]">
                  &ldquo;After four weeks of massaging Rosemary Hair Oil twice a week, shedding in the shower dropped
                  dramatically and new growth appeared along my parting.&rdquo;
                </p>
                <p className="mt-4 text-xs text-[#5A5F58]">
                  <strong className="font-medium text-[#181A17]">Ayesha Siddiqui</strong> · Lahore · Rosemary Hair Oil
                </p>
              </div>

              <div className="p-6 bg-white border border-[#E4E0D8] rounded-xl">
                <div className="flex items-center gap-0.5 text-[#9A6B2F] mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#9A6B2F]" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-[#2C2F29]">
                  &ldquo;Mixing the Regrowth Champion Kit (Rosemary + Castor) makes application effortless and rinses
                  cleanly without leaving heavy residue.&rdquo;
                </p>
                <p className="mt-4 text-xs text-[#5A5F58]">
                  <strong className="font-medium text-[#181A17]">Zainab Farooq</strong> · Rawalpindi · Regrowth Champion Kit
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Apothecary Footer */}
      <footer className="bg-[#181A17] text-[#E8E4DC] border-t border-[#2A2D28]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="font-display text-2xl font-semibold text-white">The Nature&apos;s Store</p>
            <p className="mt-3 text-xs leading-relaxed text-[#A7A49C] max-w-xs">
              Pure organic hair oils, herbal teas, ceremonial matcha, essential oils, and probiotics delivered
              nationwide across Pakistan.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-white mb-3">Collections</h3>
            <ul className="space-y-2 text-xs text-[#A7A49C]">
              <li>
                <button type="button" onClick={() => selectCollectionAndScroll('hair-oil')} className="hover:text-white cursor-pointer">
                  Hair Care &amp; Oils
                </button>
              </li>
              <li>
                <button type="button" onClick={() => selectCollectionAndScroll('herbal-tea')} className="hover:text-white cursor-pointer">
                  Herbal Tea &amp; Matcha
                </button>
              </li>
              <li>
                <button type="button" onClick={() => selectCollectionAndScroll('hormonal-superfoods')} className="hover:text-white cursor-pointer">
                  Hormonal Superfoods
                </button>
              </li>
              <li>
                <button type="button" onClick={() => selectCollectionAndScroll('food-probiotics')} className="hover:text-white cursor-pointer">
                  Food &amp; Probiotics
                </button>
              </li>
              <li>
                <button type="button" onClick={() => selectCollectionAndScroll('pain-relief')} className="hover:text-white cursor-pointer">
                  Pain Relief
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-white mb-3">Programs &amp; Information</h3>
            <ul className="space-y-2 text-xs text-[#A7A49C]">
              <li>
                <button type="button" onClick={() => setActiveInfoDoc('about-us')} className="hover:text-white cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveInfoDoc('contact-us')} className="hover:text-white cursor-pointer">
                  Contact Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveInfoDoc('wholesale')} className="hover:text-white cursor-pointer">
                  Wholesale Market
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveInfoDoc('affiliate')} className="hover:text-white cursor-pointer">
                  TNS Affiliate Program
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveInfoDoc('blogs')} className="hover:text-white cursor-pointer">
                  Blogs
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-white mb-3">Policies &amp; Disclaimers</h3>
            <ul className="space-y-2 text-xs text-[#A7A49C]">
              <li>
                <button type="button" onClick={() => setActiveInfoDoc('returns-policy')} className="hover:text-white cursor-pointer">
                  Returns and Refunds Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveInfoDoc('payment-delivery')} className="hover:text-white cursor-pointer">
                  Payment and Delivery Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveInfoDoc('privacy-policy')} className="hover:text-white cursor-pointer">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveInfoDoc('terms-conditions')} className="hover:text-white cursor-pointer">
                  Terms and Conditions
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveInfoDoc('disclaimer-personal-care')} className="hover:text-white cursor-pointer">
                  Disclaimer - Personal Care Products
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveInfoDoc('disclaimer-herbal-teas')} className="hover:text-white cursor-pointer">
                  Disclaimer - Herbal Teas
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveInfoDoc('disclaimer-food-products')} className="hover:text-white cursor-pointer">
                  Disclaimer - Food Products
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#2A2D28]">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A7A49C]">
            <p>© 2026, The Nature&apos;s Store</p>
            <div className="flex items-center gap-5">
              <a href="#catalog" onClick={() => setActiveCollection('hair-oil')} className="hover:text-white">
                Facebook
              </a>
              <a href="#catalog" onClick={() => setActiveCollection('hair-oil')} className="hover:text-white">
                Instagram
              </a>
              <a href="#catalog" onClick={() => setActiveCollection('hair-oil')} className="hover:text-white">
                TikTok
              </a>
              <a href="#catalog" onClick={() => setActiveCollection('hair-oil')} className="hover:text-white">
                Pinterest
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onOrderConfirmed={handleOrderConfirmed}
      />

      <InfoModal
        docId={activeInfoDoc}
        orders={orders}
        userEmail={userEmail}
        onLogin={(email) => setUserEmail(email)}
        onLogout={() => setUserEmail(null)}
        onClose={() => setActiveInfoDoc(null)}
      />
    </div>
  );
}
