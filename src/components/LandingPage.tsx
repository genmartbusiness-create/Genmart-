import {
  ArrowRight,
  Building2,
  ClipboardList,
  Factory,
  Lock,
  ShieldCheck,
  Store,
  Tag,
  Truck,
} from 'lucide-react';
import { AppRoute, BusinessAccount, BusinessType, Product } from '../types/genmart';
import { BUSINESS_ROLES } from '../data/indianStates';
import { FEATURED_MANUFACTURERS, HERO_NETWORK_IMAGE } from '../data/mockProducts';
import { formatInr } from '../lib/genmartService';
import { GenmartImage } from './GenmartImage';

interface LandingPageProps {
  onNavigate: (route: AppRoute) => void;
  onSelectRoleToRegister: (role: BusinessType) => void;
  onOpenProduct: (productId: string) => void;
  featuredProducts: Product[];
  activeAccount: BusinessAccount | null;
}

const ROLE_ICON_MAP = {
  manufacturer: Factory,
  pcd_company: Building2,
  wholesaler: Truck,
  chemist: Store,
};

export function LandingPage({
  onNavigate,
  onSelectRoleToRegister,
  onOpenProduct,
  featuredProducts,
  activeAccount,
}: LandingPageProps) {
  const isVerified = activeAccount?.verificationStatus === 'verified';

  return (
    <div className="bg-[#F8F7FC]">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-white border-b border-[#E6E3F1]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 w-[520px] h-[520px] rounded-full bg-[#EEECF8]/80 blur-3xl"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wider text-[#4B2E83] mb-3">
                GENMART · B2B Pharmaceutical Network
              </p>

              <h1 className="text-[clamp(2rem,4.1vw,3.4rem)] font-bold leading-[1.1] tracking-tight text-[#252238] max-w-xl">
                India&apos;s Pharmaceutical B2B Connection Network.
              </h1>

              <p className="mt-4 text-base md:text-lg text-[#77748A] leading-relaxed max-w-lg">
                One platform. Every pharma business connection. Built exclusively for licensed
                manufacturers, PCD pharma companies, wholesalers, and retail chemists.
              </p>

              {/* 2×2 Interactive Business Role Cards */}
              <div className="mt-7 grid grid-cols-2 gap-3 max-w-lg">
                {BUSINESS_ROLES.map((role) => {
                  const Icon = ROLE_ICON_MAP[role.type];
                  return (
                    <button
                      key={role.type}
                      type="button"
                      onClick={() => onSelectRoleToRegister(role.type)}
                      className="group text-left p-4 rounded-2xl bg-[#F8F7FC] hover:bg-[#EEECF8] border border-[#E6E3F1] hover:border-[#A9A5D2] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B2E83]"
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-transform duration-200 group-hover:-translate-y-0.5 ${role.tintClass}`}
                      >
                        <Icon className="w-5 h-5" strokeWidth={1.9} />
                      </div>
                      <div className="font-semibold text-sm md:text-[15px] text-[#252238] flex items-center justify-between gap-1">
                        <span>{role.shortTitle}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#77748A] group-hover:text-[#4B2E83] transition-colors shrink-0" />
                      </div>
                      <p className="mt-1 text-xs text-[#77748A] leading-snug line-clamp-2">
                        {role.licenceForms}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* 30-Minute Response Target Headline */}
              <div className="mt-7 pt-6 border-t border-[#E6E3F1] max-w-lg">
                <p className="font-display font-bold text-lg md:text-xl text-[#252238] leading-snug">
                  Your requirement. The right connection. Within 30 minutes.
                </p>
                <p className="mt-1 text-xs text-[#77748A]">
                  30 minutes is our response target, not a guarantee.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate(activeAccount ? 'products' : 'register')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#4B2E83] hover:bg-[#3B236A] text-white text-sm font-semibold transition-colors shadow-[0_6px_20px_-6px_rgba(75,46,131,0.45)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4B2E83] min-h-[44px]"
                >
                  {activeAccount ? 'Browse Marketplace' : 'Join GENMART'}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(activeAccount ? 'profile' : 'login')}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white hover:bg-[#EEECF8] border border-[#A9A5D2] text-[#4B2E83] text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B2E83] min-h-[44px]"
                >
                  {activeAccount ? 'Verification Status' : 'Login'}
                </button>
              </div>
            </div>

            {/* Right Editorial Studio Image Column */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[260px] sm:min-h-[340px] lg:min-h-full rounded-3xl overflow-hidden bg-[#EEECF8] shadow-[0_12px_28px_-8px_rgba(75,46,131,0.14)]">
                <GenmartImage
                  src={HERO_NETWORK_IMAGE}
                  alt="Modern Indian pharmaceutical packaging and quality control laboratory"
                  className="w-full h-full object-cover"
                  fallbackLabel="GENMART Pharmaceutical Network"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#252238]/75 via-[#252238]/15 to-transparent"
                />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7 text-white">
                  <p className="text-xs font-medium text-[#EEECF8]">
                    B2B Only · Drug Licence Verified Access
                  </p>
                  <p className="mt-1 font-display font-semibold text-lg sm:text-xl leading-snug max-w-md">
                    Built for compliant Indian pharma trade across every district.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column summary strip below hero split */}
          <div className="mt-10 pt-8 border-t border-[#E6E3F1] grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <div className="font-mono text-xl md:text-2xl font-semibold text-[#4B2E83] tabular-nums">
                8 Categories
              </div>
              <p className="mt-1 text-xs md:text-sm text-[#77748A]">
                Tablets, capsules, syrups, injectables, derma &amp; more
              </p>
            </div>
            <div>
              <div className="font-mono text-xl md:text-2xl font-semibold text-[#4B2E83] tabular-nums">
                4 Roles
              </div>
              <p className="mt-1 text-xs md:text-sm text-[#77748A]">
                Manufacturers, PCD brands, wholesalers &amp; chemists
              </p>
            </div>
            <div>
              <div className="font-mono text-xl md:text-2xl font-semibold text-[#45A982] tabular-nums">
                30 Min Target
              </div>
              <p className="mt-1 text-xs md:text-sm text-[#77748A]">
                Response goal for matching trade enquiries
              </p>
            </div>
            <div>
              <div className="font-mono text-xl md:text-2xl font-semibold text-[#4B2E83] tabular-nums">
                Zero Sched. X
              </div>
              <p className="mt-1 text-xs md:text-sm text-[#77748A]">
                No narcotic or consumer-facing retail sales
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW GENMART WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#4B2E83]">How GENMART works</p>
          <h2 className="mt-2 text-2xl md:text-3xl font-bold text-[#252238] tracking-tight">
            From drug licence upload to verified trade pricing in three steps
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-6 shadow-[0_2px_10px_-2px_rgba(75,46,131,0.06)]">
            <span className="font-mono text-sm font-semibold text-[#4B2E83] tabular-nums">01</span>
            <h3 className="mt-3 text-lg font-semibold text-[#252238]">
              Register your pharma business
            </h3>
            <p className="mt-2 text-sm text-[#77748A] leading-relaxed">
              Choose your business type and submit your GSTIN along with the required Form 25/28,
              20B/21B, or retail 20/21 drug licence copy.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-[0_2px_10px_-2px_rgba(75,46,131,0.06)]">
            <span className="font-mono text-sm font-semibold text-[#45A982] tabular-nums">02</span>
            <h3 className="mt-3 text-lg font-semibold text-[#252238]">
              Complete verification review
            </h3>
            <p className="mt-2 text-sm text-[#77748A] leading-relaxed">
              Pending accounts can browse public catalogue details immediately. Once verified, full
              trade prices, bulk tiers, and enquiry actions unlock.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-[0_2px_10px_-2px_rgba(75,46,131,0.06)]">
            <span className="font-mono text-sm font-semibold text-[#C84D46] tabular-nums">03</span>
            <h3 className="mt-3 text-lg font-semibold text-[#252238]">
              Source products &amp; send offers
            </h3>
            <p className="mt-2 text-sm text-[#77748A] leading-relaxed">
              Search by brand, salt composition, or manufacturer, inspect MOQ slabs, and submit
              direct trade enquiries or price offers to verified suppliers.
            </p>
          </div>
        </div>
      </section>

      {/* DISCOVER PHARMACEUTICAL PRODUCTS */}
      <section className="bg-white border-y border-[#E6E3F1] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#4B2E83]">Product catalogue</p>
              <h2 className="mt-2 text-2xl md:text-3xl font-bold text-[#252238] tracking-tight">
                Discover pharmaceutical products
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4B2E83] hover:text-[#3B236A] whitespace-nowrap shrink-0 cursor-pointer"
            >
              View all 16 listings
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.slice(0, 3).map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => onOpenProduct(product.id)}
                className="group text-left bg-[#F8F7FC] rounded-2xl overflow-hidden border border-[#E6E3F1] hover:border-[#A9A5D2] hover:shadow-[0_12px_28px_-8px_rgba(75,46,131,0.14)] transition-all duration-200 cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EEECF8]">
                  <GenmartImage
                    src={product.imageUrl}
                    alt={`${product.brandName} ${product.strength} ${product.dosageForm}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackLabel={product.brandName}
                    toneClass={product.imageTone}
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#77748A]">
                    <span className="truncate">{product.category}</span>
                    {product.isRx && (
                      <span className="font-semibold text-[#C84D46] shrink-0">Rx</span>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-display font-semibold text-base text-[#252238]">
                    {product.brandName}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#77748A] line-clamp-1">
                    {product.composition} · {product.strength}
                  </p>
                  <p className="mt-2 text-xs text-[#252238]/80">{product.manufacturer}</p>

                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#E6E3F1] text-xs">
                    <div>
                      <span className="text-[#77748A] block">MRP</span>
                      <span className="font-mono font-semibold text-sm text-[#252238] tabular-nums">
                        {formatInr(product.mrp)}
                      </span>
                    </div>
                    <div className="text-right">
                      {isVerified ? (
                        <>
                          <span className="text-[#287557] block">Trade Price</span>
                          <span className="font-mono font-semibold text-sm text-[#4B2E83] tabular-nums">
                            {formatInr(product.tradePrice)}
                          </span>
                        </>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[#77748A]">
                          <Lock className="w-3.5 h-3.5 text-[#A9A5D2]" />
                          Trade price locked
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* VERIFIED BUSINESSES + PHASE 2 PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Verified Businesses */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#4B2E83]">Trusted network</p>
            <h2 className="mt-2 text-2xl md:text-3xl font-bold text-[#252238] tracking-tight">
              Connect with verified Indian pharma businesses
            </h2>
            <p className="mt-3 text-sm md:text-base text-[#77748A] max-w-xl leading-relaxed">
              Every supplier displayed on GENMART undergoes business identity and drug-licence
              status tracking before commercial rates are exposed. Sample partners below are
              fictional demonstrations for Phase 1.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FEATURED_MANUFACTURERS.map((mfg) => (
                <div
                  key={mfg.name}
                  className="bg-white rounded-2xl p-4 border border-[#E6E3F1] flex items-start justify-between gap-3"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-[#252238]">{mfg.name}</h3>
                    <p className="mt-1 text-xs text-[#77748A]">
                      {mfg.city} · {mfg.focus}
                    </p>
                  </div>
                  <ShieldCheck className="w-4 h-4 text-[#45A982] shrink-0 mt-0.5" />
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Phase 2 Preview Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-2xl p-6 shadow-[0_2px_10px_-2px_rgba(75,46,131,0.06)]">
              <div className="w-10 h-10 rounded-xl bg-[#EEECF8] text-[#4B2E83] flex items-center justify-center mb-3">
                <ClipboardList className="w-5 h-5" />
              </div>
              <p className="text-xs text-[#77748A]">Coming in Phase 2</p>
              <h3 className="mt-1 text-lg font-semibold text-[#252238]">
                Post requirements and receive quotations
              </h3>
              <p className="mt-2 text-sm text-[#77748A] leading-relaxed">
                Publish stock needs with a 30-minute target response countdown and compare supplier
                price, MOQ, and delivery lead times side by side.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('requirements')}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4B2E83] hover:text-[#3B236A] cursor-pointer"
              >
                Preview Phase 2 roadmap
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-[0_2px_10px_-2px_rgba(75,46,131,0.06)]">
              <div className="w-10 h-10 rounded-xl bg-[#FFF1F0] text-[#C84D46] flex items-center justify-center mb-3">
                <Tag className="w-5 h-5" />
              </div>
              <p className="text-xs text-[#77748A]">Coming in Phase 2</p>
              <h3 className="mt-1 text-lg font-semibold text-[#252238]">
                Explore business offers
              </h3>
              <p className="mt-2 text-sm text-[#77748A] leading-relaxed">
                Discover admin-approved wholesale batch schemes and seasonal offers that
                automatically expire after their end date.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('offers')}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4B2E83] hover:text-[#3B236A] cursor-pointer"
              >
                Preview offers plan
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE GENMART */}
      <section className="bg-[#EEECF8]/60 border-t border-[#E6E3F1] py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold text-[#252238] tracking-tight">
              Why choose GENMART
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#77748A]">
              Designed around the real workflows of Indian pharma sourcing, compliance, and bulk
              distribution.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_-2px_rgba(75,46,131,0.05)]">
              <h3 className="text-base font-semibold text-[#252238]">
                Role-gated commercial pricing
              </h3>
              <p className="mt-1.5 text-sm text-[#77748A] leading-relaxed">
                Trade prices, bulk slabs, and offer submission stay hidden until a business account
                holds Verified status.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_-2px_rgba(75,46,131,0.05)]">
              <h3 className="text-base font-semibold text-[#252238]">
                Composition-first discovery
              </h3>
              <p className="mt-1.5 text-sm text-[#77748A] leading-relaxed">
                Filter instantly by generic salt, dosage form, strength, manufacturer, and stock
                availability on desktop or mobile.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_-2px_rgba(75,46,131,0.05)]">
              <h3 className="text-base font-semibold text-[#252238]">
                Strict B2B compliance stance
              </h3>
              <p className="mt-1.5 text-sm text-[#77748A] leading-relaxed">
                No consumer checkout, online drug payments, direct-to-patient delivery, narcotic, or
                Schedule X listings.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-2xl bg-white p-5 sm:p-6 border border-[#E6E3F1] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="max-w-2xl">
              <h3 className="text-sm font-semibold text-[#252238]">
                Ready to inspect the Phase 1 marketplace?
              </h3>
              <p className="mt-1 text-xs md:text-sm text-[#77748A]">
                Use the demo OTP login or register a business to test Pending, Verified, and
                Rejected access controls.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="px-5 py-2.5 rounded-xl bg-[#4B2E83] hover:bg-[#3B236A] text-white text-sm font-semibold cursor-pointer min-h-[44px]"
              >
                Explore Products
              </button>
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="px-5 py-2.5 rounded-xl bg-[#EEECF8] hover:bg-[#E2DEF3] text-[#4B2E83] text-sm font-semibold cursor-pointer min-h-[44px]"
              >
                Demo Login
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL FOOTER */}
      <footer className="bg-white border-t border-[#E6E3F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#E6E3F1]">
            <div className="md:col-span-5">
              <div className="font-display text-xl font-extrabold tracking-tight text-[#4B2E83]">
                GENMART
              </div>
              <p className="mt-2 text-sm text-[#77748A] max-w-sm leading-relaxed">
                India&apos;s Pharmaceutical B2B Connection Network for manufacturers, PCD pharma
                companies, wholesalers, and retail chemists.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2 text-sm">
              <div className="font-semibold text-[#252238]">Phase 1 Modules</div>
              <div className="flex flex-col items-start gap-1.5 text-[#77748A]">
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="hover:text-[#4B2E83] cursor-pointer"
                >
                  Product Marketplace
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('register')}
                  className="hover:text-[#4B2E83] cursor-pointer"
                >
                  Business Registration
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="hover:text-[#4B2E83] cursor-pointer"
                >
                  Demo OTP Login
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('profile')}
                  className="hover:text-[#4B2E83] cursor-pointer"
                >
                  Verification Status
                </button>
              </div>
            </div>

            <div className="md:col-span-4 space-y-2 text-sm">
              <div className="font-semibold text-[#252238]">Compliance &amp; Scope</div>
              <p className="text-xs text-[#77748A] leading-relaxed">
                Exclusively B2B. No consumer purchases, online payments, direct medicine delivery,
                Schedule X, or narcotic listings. Licensing, drug-sale permissions, product listing
                rules, and promotional compliance require review by a qualified Indian pharmaceutical
                regulatory professional.
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#77748A]">
            <span>© 2026 GENMART. Phase 1 Frontend Prototype with fictional sample data.</span>
            <span>30 minutes is our response target, not a guarantee.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
