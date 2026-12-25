import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Lock,
  ShieldAlert,
} from 'lucide-react';
import { AppRoute, BusinessAccount, Product } from '../types/genmart';
import { formatInr } from '../lib/genmartService';
import { GenmartImage } from './GenmartImage';

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
  activeAccount: BusinessAccount | null;
  isSaved: boolean;
  onBack: () => void;
  onOpenProduct: (productId: string) => void;
  onRequestEnquiry: (product: Product) => void;
  onRequestOffer: (product: Product) => void;
  onToggleSave: (productId: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export function ProductDetailView({
  product,
  relatedProducts,
  activeAccount,
  isSaved,
  onBack,
  onOpenProduct,
  onRequestEnquiry,
  onRequestOffer,
  onToggleSave,
  onNavigate,
}: ProductDetailViewProps) {
  const isVerified = activeAccount?.verificationStatus === 'verified';
  const marginVsMrp =
    product.mrp > 0 ? Math.round(((product.mrp - product.tradePrice) / product.mrp) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 animate-fade-up">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#77748A] hover:text-[#4B2E83] mb-5 cursor-pointer min-h-[40px]"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Products
      </button>

      {/* Main Contiguous PDP Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Image Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-20">
          <div className="aspect-[4/3] w-full rounded-3xl overflow-hidden bg-[#EEECF8] border border-[#E6E3F1] shadow-[0_2px_10px_-2px_rgba(75,46,131,0.06)]">
            <GenmartImage
              src={product.imageUrl}
              alt={`${product.brandName} ${product.strength} ${product.dosageForm}`}
              className="w-full h-full object-cover"
              fallbackLabel={product.brandName}
              toneClass={product.imageTone}
            />
          </div>
          <p className="mt-3 text-xs text-[#77748A] leading-relaxed">
            Illustrative packaging photo. Actual cartons carry manufacturer batch, licence, and
            regulatory labeling. SKU: <span className="font-mono">{product.sku}</span>
          </p>
        </div>

        {/* Details & Commercial Module */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E3F1] shadow-[0_2px_10px_-2px_rgba(75,46,131,0.06)]">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#77748A]">
              <span>
                {product.category} · {product.therapeuticClass}
              </span>
              {product.isRx ? (
                <span className="font-semibold text-[#C84D46]">
                  Rx · {product.scheduleLabel ?? 'Prescription Only'}
                </span>
              ) : (
                <span className="font-medium text-[#287557]">Non-Rx / OTC eligible</span>
              )}
            </div>

            <div className="mt-2 flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#252238] tracking-tight">
                  {product.brandName}
                </h1>
                <p className="mt-1 text-sm sm:text-base text-[#77748A]">
                  {product.composition} · <strong className="text-[#252238]">{product.strength}</strong>
                </p>
              </div>

              <button
                type="button"
                onClick={() => onToggleSave(product.id)}
                aria-label={isSaved ? 'Remove from saved products' : 'Save product'}
                className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                  isSaved
                    ? 'bg-[#4B2E83] border-[#4B2E83] text-white'
                    : 'bg-white border-[#E6E3F1] text-[#77748A] hover:text-[#4B2E83] hover:border-[#A9A5D2]'
                }`}
              >
                <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
              </button>
            </div>

            <p className="mt-3 text-sm text-[#252238]/85 leading-relaxed">{product.summary}</p>

            {/* Commercial Pricing Card */}
            <div className="mt-6 rounded-2xl bg-[#F8F7FC] p-5 border border-[#E6E3F1]">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <span className="text-xs text-[#77748A] block">MRP ({product.unitLabel})</span>
                  <span className="font-mono text-xl font-bold text-[#252238] tabular-nums">
                    {formatInr(product.mrp)}
                  </span>
                </div>

                <div>
                  <span className="text-xs text-[#77748A] block">Trade Price</span>
                  {isVerified ? (
                    <span className="font-mono text-xl font-bold text-[#4B2E83] tabular-nums">
                      {formatInr(product.tradePrice)}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#77748A] mt-1">
                      <Lock className="w-4 h-4 text-[#A9A5D2]" />
                      Locked
                    </span>
                  )}
                </div>

                <div>
                  <span className="text-xs text-[#77748A] block">MOQ</span>
                  <span className="font-mono text-xl font-bold text-[#252238] tabular-nums">
                    {product.moq} {product.unitLabel}s
                  </span>
                </div>
              </div>

              {isVerified ? (
                <div className="mt-4 pt-4 border-t border-[#E6E3F1]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="text-xs font-semibold text-[#252238]">
                      Bulk Price Tiers (excl. {product.gstPercent}% GST)
                    </span>
                    <span className="text-xs font-semibold text-[#287557] tabular-nums">
                      Indicative {marginVsMrp}% off MRP
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {product.bulkTiers.map((tier) => (
                      <div
                        key={tier.label}
                        className="rounded-xl bg-white border border-[#E6E3F1] p-3 text-xs"
                      >
                        <div className="text-[#77748A]">{tier.label}</div>
                        <div className="mt-1 font-mono text-sm font-bold text-[#4B2E83] tabular-nums">
                          {formatInr(tier.pricePerUnit)} / {product.unitLabel}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-4 pt-4 border-t border-[#E6E3F1] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-[#77748A]">
                    Trade prices, bulk MOQ slabs, and B2B offer tools are reserved for verified
                    business accounts.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate(activeAccount ? 'profile' : 'login')}
                    className="px-4 py-2 rounded-lg bg-[#EEECF8] hover:bg-[#E2DEF3] text-[#4B2E83] text-xs font-semibold whitespace-nowrap cursor-pointer shrink-0"
                  >
                    {activeAccount ? 'Check Verification' : 'Login / Verify'}
                  </button>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onRequestEnquiry(product)}
                className="h-12 px-5 rounded-xl bg-[#4B2E83] hover:bg-[#3B236A] text-white text-sm font-semibold cursor-pointer transition-colors"
              >
                Send Enquiry
              </button>
              <button
                type="button"
                onClick={() => onRequestOffer(product)}
                className="h-12 px-5 rounded-xl bg-white hover:bg-[#EEECF8] border border-[#A9A5D2] text-[#4B2E83] text-sm font-semibold cursor-pointer transition-colors"
              >
                Make Offer
              </button>
            </div>

            {/* Specifications Table */}
            <div className="mt-7 pt-6 border-t border-[#E6E3F1]">
              <h2 className="text-base font-semibold text-[#252238] mb-3">
                Product Specifications
              </h2>
              <dl className="divide-y divide-[#E6E3F1] text-sm">
                {[
                  ['Dosage Form', product.dosageForm],
                  ['Pack Size', product.packSize],
                  ['Expiry Information', `${product.expiryDate} (${product.shelfLifeMonths} months shelf life)`],
                  ['Availability', product.availability],
                  ['Storage', product.storageCondition],
                  ['HSN / GST', `${product.hsnCode} · ${product.gstPercent}% GST`],
                ].map(([label, val]) => (
                  <div key={label} className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#77748A]">{label}</dt>
                    <dd className="font-medium text-[#252238] sm:text-right">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Manufacturer Card */}
            <div className="mt-6 pt-5 border-t border-[#E6E3F1] flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-[#77748A]">Manufacturer (fictional sample partner)</p>
                <h3 className="text-base font-semibold text-[#252238] mt-0.5">
                  {product.manufacturer}
                </h3>
                <p className="text-xs text-[#77748A] mt-0.5">
                  {product.manufacturerLocation} · {product.manufacturerCert}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#287557] shrink-0">
                <CheckCircle2 className="w-4 h-4 text-[#45A982]" />
                Verified Partner
              </span>
            </div>

            <div className="mt-5 rounded-xl bg-[#F8F7FC] p-3.5 border border-[#E6E3F1] flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-[#4B2E83] shrink-0 mt-0.5" />
              <p className="text-xs text-[#77748A] leading-relaxed">
                For licensed B2B trade only. Not a consumer storefront. No online payments,
                direct-to-patient delivery, narcotic, or Schedule X drugs. Regulatory compliance
                requires qualified Indian pharmaceutical review.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-[#252238] mb-5">
            More in {product.category}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {relatedProducts.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onOpenProduct(rel.id)}
                className="text-left bg-white rounded-2xl overflow-hidden border border-[#E6E3F1] hover:border-[#A9A5D2] transition-colors cursor-pointer"
              >
                <div className="aspect-[4/3] w-full bg-[#EEECF8]">
                  <GenmartImage
                    src={rel.imageUrl}
                    alt={rel.brandName}
                    className="w-full h-full object-cover"
                    fallbackLabel={rel.brandName}
                  />
                </div>
                <div className="p-3.5">
                  <h3 className="text-sm font-semibold text-[#252238] truncate">{rel.brandName}</h3>
                  <p className="text-xs text-[#77748A] truncate mt-0.5">{rel.strength}</p>
                  <p className="mt-2 font-mono text-xs font-semibold text-[#4B2E83] tabular-nums">
                    MRP {formatInr(rel.mrp)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
