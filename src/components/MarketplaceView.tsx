import { useMemo, useState } from 'react';
import {
  Bookmark,
  Lock,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  AppRoute,
  AvailabilityStatus,
  BusinessAccount,
  Product,
  ProductCategory,
  ProductFilterState,
} from '../types/genmart';
import { PRODUCT_CATEGORIES } from '../data/indianStates';
import { formatInr } from '../lib/genmartService';
import { GenmartImage } from './GenmartImage';

interface MarketplaceViewProps {
  products: Product[];
  activeAccount: BusinessAccount | null;
  savedProductIds: string[];
  filters: ProductFilterState;
  onFiltersChange: (next: ProductFilterState) => void;
  onOpenProduct: (productId: string) => void;
  onRequestEnquiry: (product: Product) => void;
  onRequestOffer: (product: Product) => void;
  onToggleSave: (productId: string) => void;
  onNavigate: (route: AppRoute) => void;
}

const DEFAULT_FILTERS: ProductFilterState = {
  search: '',
  category: 'All',
  manufacturer: 'All',
  dosageForm: 'All',
  strength: 'All',
  availability: 'All',
  minMrp: '',
  maxMrp: '',
  sortBy: 'relevance',
};

export function MarketplaceView({
  products,
  activeAccount,
  savedProductIds,
  filters,
  onFiltersChange,
  onOpenProduct,
  onRequestEnquiry,
  onRequestOffer,
  onToggleSave,
  onNavigate,
}: MarketplaceViewProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isVerified = activeAccount?.verificationStatus === 'verified';

  const manufacturers = useMemo(
    () => Array.from(new Set(products.map((p) => p.manufacturer))).sort(),
    [products]
  );
  const dosageForms = useMemo(
    () => Array.from(new Set(products.map((p) => p.dosageForm))).sort(),
    [products]
  );
  const strengths = useMemo(
    () => Array.from(new Set(products.map((p) => p.strength))).sort(),
    [products]
  );

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.category !== 'All') count += 1;
    if (filters.manufacturer !== 'All') count += 1;
    if (filters.dosageForm !== 'All') count += 1;
    if (filters.strength !== 'All') count += 1;
    if (filters.availability !== 'All') count += 1;
    if (filters.minMrp.trim() !== '') count += 1;
    if (filters.maxMrp.trim() !== '') count += 1;
    return count;
  }, [filters]);

  const filteredProducts = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    const min = filters.minMrp.trim() !== '' ? Number(filters.minMrp) : null;
    const max = filters.maxMrp.trim() !== '' ? Number(filters.maxMrp) : null;

    const list = products.filter((p) => {
      if (q) {
        const hay = `${p.brandName} ${p.composition} ${p.manufacturer} ${p.therapeuticClass}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filters.category !== 'All' && p.category !== filters.category) return false;
      if (filters.manufacturer !== 'All' && p.manufacturer !== filters.manufacturer) return false;
      if (filters.dosageForm !== 'All' && p.dosageForm !== filters.dosageForm) return false;
      if (filters.strength !== 'All' && p.strength !== filters.strength) return false;
      if (filters.availability !== 'All' && p.availability !== filters.availability) return false;
      if (min !== null && !Number.isNaN(min) && p.mrp < min) return false;
      if (max !== null && !Number.isNaN(max) && p.mrp > max) return false;
      return true;
    });

    if (filters.sortBy === 'mrp_asc') {
      return [...list].sort((a, b) => a.mrp - b.mrp);
    }
    if (filters.sortBy === 'mrp_desc') {
      return [...list].sort((a, b) => b.mrp - a.mrp);
    }
    if (filters.sortBy === 'moq_asc') {
      return [...list].sort((a, b) => a.moq - b.moq);
    }
    return list;
  }, [products, filters]);

  const updateFilter = <K extends keyof ProductFilterState>(
    key: K,
    value: ProductFilterState[K]
  ) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const resetFilters = () => {
    onFiltersChange(DEFAULT_FILTERS);
  };

  const renderFilterControls = () => (
    <div className="space-y-5">
      {/* Category List */}
      <div>
        <h3 className="text-xs font-semibold text-[#77748A] mb-2">Categories</h3>
        <div className="space-y-1">
          {(['All', ...PRODUCT_CATEGORIES] as (ProductCategory | 'All')[]).map((cat) => {
            const active = filters.category === cat;
            const count =
              cat === 'All'
                ? products.length
                : products.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => updateFilter('category', cat)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#EEECF8] text-[#4B2E83] font-semibold'
                    : 'text-[#252238] hover:bg-[#F8F7FC]'
                }`}
              >
                <span className="truncate">{cat === 'All' ? 'All Categories' : cat}</span>
                <span className="font-mono text-xs text-[#77748A] tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Manufacturer */}
      <div>
        <label htmlFor="flt-mfg" className="block text-xs font-semibold text-[#77748A] mb-1.5">
          Manufacturer
        </label>
        <select
          id="flt-mfg"
          value={filters.manufacturer}
          onChange={(e) => updateFilter('manufacturer', e.target.value)}
          className="w-full h-10 px-3 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] text-sm text-[#252238] focus:border-[#4B2E83] focus:outline-none"
        >
          <option value="All">All manufacturers</option>
          {manufacturers.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {/* Dosage Form */}
      <div>
        <label htmlFor="flt-dosage" className="block text-xs font-semibold text-[#77748A] mb-1.5">
          Dosage form
        </label>
        <select
          id="flt-dosage"
          value={filters.dosageForm}
          onChange={(e) => updateFilter('dosageForm', e.target.value)}
          className="w-full h-10 px-3 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] text-sm text-[#252238] focus:border-[#4B2E83] focus:outline-none"
        >
          <option value="All">All dosage forms</option>
          {dosageForms.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      {/* Strength */}
      <div>
        <label htmlFor="flt-strength" className="block text-xs font-semibold text-[#77748A] mb-1.5">
          Strength
        </label>
        <select
          id="flt-strength"
          value={filters.strength}
          onChange={(e) => updateFilter('strength', e.target.value)}
          className="w-full h-10 px-3 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] text-sm text-[#252238] focus:border-[#4B2E83] focus:outline-none"
        >
          <option value="All">All strengths</option>
          {strengths.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* MRP Price Range */}
      <div>
        <span className="block text-xs font-semibold text-[#77748A] mb-1.5">MRP range (₹)</span>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min="0"
            inputMode="numeric"
            value={filters.minMrp}
            onChange={(e) => updateFilter('minMrp', e.target.value)}
            placeholder="Min ₹"
            aria-label="Minimum MRP in rupees"
            className="w-full h-10 px-3 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] text-sm font-mono tabular-nums focus:border-[#4B2E83] focus:outline-none"
          />
          <input
            type="number"
            min="0"
            inputMode="numeric"
            value={filters.maxMrp}
            onChange={(e) => updateFilter('maxMrp', e.target.value)}
            placeholder="Max ₹"
            aria-label="Maximum MRP in rupees"
            className="w-full h-10 px-3 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] text-sm font-mono tabular-nums focus:border-[#4B2E83] focus:outline-none"
          />
        </div>
      </div>

      {/* Availability */}
      <div>
        <label htmlFor="flt-avail" className="block text-xs font-semibold text-[#77748A] mb-1.5">
          Availability
        </label>
        <select
          id="flt-avail"
          value={filters.availability}
          onChange={(e) => updateFilter('availability', e.target.value as AvailabilityStatus | 'All')}
          className="w-full h-10 px-3 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] text-sm text-[#252238] focus:border-[#4B2E83] focus:outline-none"
        >
          <option value="All">All stock statuses</option>
          <option value="In Stock">In Stock</option>
          <option value="Low Stock">Low Stock</option>
          <option value="Made to Order">Made to Order</option>
        </select>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full h-10 rounded-xl bg-[#EEECF8] hover:bg-[#E2DEF3] text-[#4B2E83] text-xs font-semibold cursor-pointer"
        >
          Reset all filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 md:py-10 animate-fade-up">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#E6E3F1]">
        <div>
          <p className="text-xs font-semibold text-[#4B2E83]">
            GENMART B2B Catalogue · No Schedule X or Narcotics
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-[#252238] tracking-tight">
            Product Marketplace
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#77748A]">
            Search by brand name, salt composition, or fictional Indian manufacturer.
          </p>
        </div>

        {/* Access Status Strip */}
        {!isVerified && (
          <div className="flex items-center gap-3 rounded-2xl bg-[#EEECF8] px-4 py-3 text-xs text-[#252238] max-w-md">
            <Lock className="w-4 h-4 text-[#4B2E83] shrink-0" />
            <div className="leading-snug">
              <strong>Trade prices locked.</strong>{' '}
              {activeAccount ? (
                <span>
                  Status: <span className="capitalize font-semibold">{activeAccount.verificationStatus}</span>.{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('profile')}
                    className="text-[#4B2E83] font-semibold underline cursor-pointer"
                  >
                    Open Verification
                  </button>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="text-[#4B2E83] font-semibold underline cursor-pointer"
                >
                  Login or verify business
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Search + Sort + Mobile Filter Button */}
      <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#77748A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={filters.search}
            onChange={(e) => updateFilter('search', e.target.value)}
            placeholder="Search brand, salt composition, or manufacturer..."
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-[#E6E3F1] focus:border-[#4B2E83] focus:outline-none focus:ring-2 focus:ring-[#A9A5D2]/30 text-sm text-[#252238]"
          />
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="lg:hidden flex-1 sm:flex-none inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-white border border-[#E6E3F1] hover:border-[#A9A5D2] text-sm font-semibold text-[#252238] cursor-pointer whitespace-nowrap"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#4B2E83]" />
            Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </button>

          <select
            value={filters.sortBy}
            onChange={(e) =>
              updateFilter('sortBy', e.target.value as ProductFilterState['sortBy'])
            }
            aria-label="Sort products"
            className="flex-1 sm:flex-none h-11 px-3 rounded-xl bg-white border border-[#E6E3F1] text-sm text-[#252238] focus:border-[#4B2E83] focus:outline-none"
          >
            <option value="relevance">Sort: Relevance</option>
            <option value="mrp_asc">MRP: Low to High</option>
            <option value="mrp_desc">MRP: High to Low</option>
            <option value="moq_asc">MOQ: Lowest First</option>
          </select>
        </div>
      </div>

      {/* Horizontal quick category strip for mobile */}
      <div className="lg:hidden mt-3 flex items-center gap-1.5 overflow-x-auto thin-scroll pb-1">
        {(['All', ...PRODUCT_CATEGORIES] as (ProductCategory | 'All')[]).map((cat) => {
          const active = filters.category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => updateFilter('category', cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[36px] ${
                active
                  ? 'bg-[#4B2E83] text-white'
                  : 'bg-white border border-[#E6E3F1] text-[#77748A]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Desktop Sidebar + Grid */}
      <div className="mt-6 flex gap-7 items-start">
        <aside className="hidden lg:block w-64 xl:w-72 shrink-0 bg-white rounded-3xl p-5 border border-[#E6E3F1] shadow-[0_2px_10px_-2px_rgba(75,46,131,0.04)] sticky top-20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-[#252238]">Filters</h2>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-[#4B2E83] hover:underline cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
          {renderFilterControls()}
        </aside>

        {/* Product Grid Area */}
        <div className="flex-1 min-w-0">
          <div className="mb-3.5 flex items-center justify-between text-xs text-[#77748A]">
            <span className="tabular-nums">
              Showing <strong className="text-[#252238]">{filteredProducts.length}</strong> of{' '}
              {products.length} products
            </span>
            {filters.category !== 'All' && (
              <button
                type="button"
                onClick={() => updateFilter('category', 'All')}
                className="text-[#4B2E83] font-semibold hover:underline cursor-pointer"
              >
                Show all categories
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 text-center border border-[#E6E3F1]">
              <h2 className="text-lg font-semibold text-[#252238]">No matching products found</h2>
              <p className="mt-1.5 text-sm text-[#77748A] max-w-md mx-auto">
                Try clearing a filter or searching by generic salt composition such as
                &ldquo;Paracetamol&rdquo; or &ldquo;Telmisartan&rdquo;.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 px-5 py-2.5 rounded-xl bg-[#4B2E83] text-white text-sm font-semibold cursor-pointer min-h-[44px]"
              >
                Reset Search &amp; Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-5">
              {filteredProducts.map((product) => {
                const isSaved = savedProductIds.includes(product.id);
                const lowestBulk = product.bulkTiers[product.bulkTiers.length - 1];
                return (
                  <article
                    key={product.id}
                    className="group bg-white rounded-2xl overflow-hidden border border-[#E6E3F1] hover:border-[#A9A5D2] hover:shadow-[0_12px_28px_-8px_rgba(75,46,131,0.12)] transition-all duration-200 flex flex-col"
                  >
                    {/* Image */}
                    <div className="relative aspect-[4/3] w-full bg-[#EEECF8] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product.id)}
                        className="w-full h-full block cursor-pointer focus-visible:outline-none"
                        aria-label={`View details for ${product.brandName}`}
                      >
                        <GenmartImage
                          src={product.imageUrl}
                          alt={`${product.brandName} ${product.strength}`}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          fallbackLabel={product.brandName}
                          toneClass={product.imageTone}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleSave(product.id)}
                        aria-label={isSaved ? 'Remove from saved products' : 'Save product'}
                        className={`absolute top-2 right-2 w-8 h-8 rounded-lg flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer ${
                          isSaved
                            ? 'bg-[#4B2E83] text-white'
                            : 'bg-white/90 text-[#77748A] hover:text-[#4B2E83]'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    {/* Content */}
                    <div className="p-3 sm:p-4 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-1 text-[10px] sm:text-xs text-[#77748A]">
                        <span className="truncate">{product.dosageForm}</span>
                        {product.isRx && (
                          <span className="font-semibold text-[#C84D46] shrink-0">Rx</span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenProduct(product.id)}
                        className="mt-1 text-left cursor-pointer"
                      >
                        <h3 className="font-display font-semibold text-[13px] sm:text-[15px] text-[#252238] leading-snug line-clamp-1 group-hover:text-[#4B2E83]">
                          {product.brandName}
                        </h3>
                      </button>

                      <p className="mt-0.5 text-[11px] sm:text-xs text-[#77748A] line-clamp-2 leading-snug">
                        {product.composition} · {product.strength}
                      </p>

                      <p className="mt-1.5 text-[11px] sm:text-xs text-[#252238]/85 truncate">
                        {product.manufacturer}
                      </p>

                      <div className="mt-1 text-[10px] sm:text-[11px] text-[#77748A] tabular-nums">
                        {product.packSize} · Exp {product.expiryDate}
                      </div>

                      {/* Pricing block */}
                      <div className="mt-auto pt-3 border-t border-[#E6E3F1] space-y-1">
                        <div className="flex items-baseline justify-between gap-1 text-[11px] sm:text-xs">
                          <span className="text-[#77748A]">MRP</span>
                          <span className="font-mono font-semibold text-[#252238] tabular-nums">
                            {formatInr(product.mrp)}
                          </span>
                        </div>

                        {isVerified ? (
                          <>
                            <div className="flex items-baseline justify-between gap-1 text-[11px] sm:text-xs">
                              <span className="text-[#287557] font-medium">Trade</span>
                              <span className="font-mono font-bold text-[#4B2E83] text-xs sm:text-sm tabular-nums">
                                {formatInr(product.tradePrice)}
                              </span>
                            </div>
                            <div className="text-[10px] sm:text-[11px] text-[#77748A] tabular-nums flex items-center justify-between gap-1">
                              <span>MOQ {product.moq}</span>
                              <span className="text-[#287557] truncate">
                                Best {formatInr(lowestBulk.pricePerUnit)}
                              </span>
                            </div>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onNavigate(activeAccount ? 'profile' : 'login')}
                            className="w-full pt-0.5 flex items-center justify-between gap-1 text-[10px] sm:text-[11px] text-[#4B2E83] font-medium cursor-pointer"
                          >
                            <span className="inline-flex items-center gap-1 truncate">
                              <Lock className="w-3 h-3 shrink-0" />
                              Verify for trade price
                            </span>
                            <span className="text-[#77748A] shrink-0 tabular-nums">
                              MOQ {product.moq}
                            </span>
                          </button>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenProduct(product.id)}
                          className="h-9 sm:h-9 px-2 rounded-lg bg-[#EEECF8] hover:bg-[#E2DEF3] text-[#4B2E83] text-[11px] sm:text-xs font-semibold cursor-pointer whitespace-nowrap"
                        >
                          View Details
                        </button>
                        <button
                          type="button"
                          onClick={() => onRequestEnquiry(product)}
                          className="h-9 sm:h-9 px-2 rounded-lg bg-[#4B2E83] hover:bg-[#3B236A] text-white text-[11px] sm:text-xs font-semibold cursor-pointer whitespace-nowrap"
                        >
                          Send Enquiry
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRequestOffer(product)}
                        className="mt-1.5 h-8 w-full rounded-lg border border-[#E6E3F1] hover:border-[#A9A5D2] text-[#252238] hover:text-[#4B2E83] text-[11px] sm:text-xs font-medium cursor-pointer transition-colors"
                      >
                        Make Offer
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Slide-Up Filter Drawer */}
      {drawerOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
        >
          <div
            className="absolute inset-0 bg-[#252238]/45 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative bg-white rounded-t-3xl max-h-[84vh] flex flex-col shadow-2xl">
            <div className="w-10 h-1.5 bg-[#D4D0E5] rounded-full mx-auto mt-3 mb-1" />
            <div className="px-5 py-3 border-b border-[#E6E3F1] flex items-center justify-between">
              <h2 className="text-base font-bold text-[#252238]">Filter Catalogue</h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close filter drawer"
                className="w-10 h-10 rounded-xl flex items-center justify-center text-[#77748A] hover:bg-[#F8F7FC] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto thin-scroll">{renderFilterControls()}</div>
            <div className="p-4 border-t border-[#E6E3F1] bg-white pb-safe">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="w-full h-12 rounded-xl bg-[#4B2E83] text-white text-sm font-semibold cursor-pointer"
              >
                Show {filteredProducts.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
