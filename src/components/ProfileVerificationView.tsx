import { useRef, ChangeEvent } from 'react';
import {
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Lock,
  LogOut,
  ShieldAlert,
  Upload,
  X,
  XCircle,
} from 'lucide-react';
import {
  AppRoute,
  BusinessAccount,
  Product,
  ProductEnquiry,
  TradeOfferProposal,
  VerificationStatus,
} from '../types/genmart';
import { BUSINESS_ROLE_MAP } from '../data/indianStates';
import { formatFileSize, formatInr } from '../lib/genmartService';
import { VerificationIndicator } from './VerificationIndicator';

interface ProfileVerificationViewProps {
  activeAccount: BusinessAccount | null;
  savedProducts: Product[];
  enquiries: ProductEnquiry[];
  offerProposals: TradeOfferProposal[];
  onNavigate: (route: AppRoute) => void;
  onOpenProduct: (productId: string) => void;
  onLogout: () => void;
  onResubmitLicence: (file: File) => void;
  onRemoveSaved: (productId: string) => void;
}

export function ProfileVerificationView({
  activeAccount,
  savedProducts,
  enquiries,
  offerProposals,
  onNavigate,
  onOpenProduct,
  onLogout,
  onResubmitLicence,
  onRemoveSaved,
}: ProfileVerificationViewProps) {
  const reuploadRef = useRef<HTMLInputElement | null>(null);

  if (!activeAccount) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 animate-fade-up">
        <div className="bg-white rounded-3xl p-8 sm:p-10 text-center border border-[#E6E3F1] shadow-[0_2px_10px_-2px_rgba(75,46,131,0.06)]">
          <div className="w-14 h-14 rounded-2xl bg-[#EEECF8] text-[#4B2E83] flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="mt-5 text-2xl font-bold text-[#252238]">
            Sign in to view your business profile
          </h1>
          <p className="mt-2 text-sm text-[#77748A] max-w-md mx-auto leading-relaxed">
            Manage your drug licence verification status, saved formulations, enquiries, and trade
            offers inside your GENMART account.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="px-6 py-3 rounded-xl bg-[#4B2E83] hover:bg-[#3B236A] text-white text-sm font-semibold cursor-pointer min-h-[44px]"
            >
              Email Login
            </button>
            <button
              type="button"
              onClick={() => onNavigate('register')}
              className="px-6 py-3 rounded-xl bg-[#EEECF8] hover:bg-[#E2DEF3] text-[#4B2E83] text-sm font-semibold cursor-pointer min-h-[44px]"
            >
              Register Business
            </button>
          </div>
        </div>
      </div>
    );
  }

  const role = BUSINESS_ROLE_MAP[activeAccount.businessType];
  const isVerified = activeAccount.verificationStatus === 'verified';
  const isRejected = activeAccount.verificationStatus === 'rejected';
  const myEnquiries = enquiries.filter((e) => e.businessAccountId === activeAccount.id);
  const myOffers = offerProposals.filter((o) => o.businessAccountId === activeAccount.id);

  const handleFileReupload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onResubmitLicence(file);
    e.target.value = '';
  };

  const statusCardClass = isVerified
    ? 'bg-[#E9F6F0] border-[#BFE6D5]'
    : isRejected
      ? 'bg-[#FFF1F0] border-[#F8C8C4]'
      : 'bg-[#FDF5E6] border-[#F1DCB0]';

  const permissions = [
    { label: 'Browse public product catalogue', allowed: true },
    { label: 'View MRP, composition & manufacturer details', allowed: true },
    { label: 'View trade prices & bulk MOQ price tiers', allowed: isVerified },
    { label: 'Send supplier enquiries & make offers', allowed: isVerified },
    { label: 'Post requirements & send quotations (Phase 2)', allowed: isVerified },
    { label: 'Publish business offers (Phase 2)', allowed: isVerified },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 animate-fade-up space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#4B2E83]">
            {role.title} · Ref {activeAccount.applicationRef}
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-[#252238] tracking-tight">
            {activeAccount.businessName}
          </h1>
          <div className="mt-2">
            <VerificationIndicator status={activeAccount.verificationStatus} />
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#FFF1F0] border border-[#E6E3F1] hover:border-[#F8C8C4] text-sm font-medium text-[#77748A] hover:text-[#B8413A] transition-colors cursor-pointer shrink-0 min-h-[44px]"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </div>

      {/* Status Banner + Demo Switcher */}
      <div className={`rounded-3xl p-5 sm:p-6 border ${statusCardClass}`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-3.5 max-w-2xl">
            {isVerified ? (
              <CheckCircle2 className="w-6 h-6 text-[#45A982] shrink-0 mt-0.5" />
            ) : isRejected ? (
              <XCircle className="w-6 h-6 text-[#C84D46] shrink-0 mt-0.5" />
            ) : (
              <Clock className="w-6 h-6 text-[#C27B12] shrink-0 mt-0.5" />
            )}
            <div>
              <h2 className="text-base font-semibold text-[#252238]">
                {isVerified
                  ? 'Your business account is verified'
                  : isRejected
                    ? 'Licence document needs re-submission'
                    : 'Your business verification is pending'}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#252238]/80 leading-relaxed">
                {isVerified
                  ? 'Full B2B access is enabled. You can view trade prices, bulk pricing slabs, send enquiries, and make offers across the marketplace.'
                  : isRejected
                    ? activeAccount.rejectionReason ??
                      'Your uploaded licence could not be validated. Please upload a clearer document and resubmit.'
                    : 'You can browse public catalogue details now. Trade prices, enquiry submission, and restricted B2B features remain locked until verification completes.'}
              </p>

              {isRejected && (
                <div className="mt-3">
                  <input
                    ref={reuploadRef}
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileReupload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => reuploadRef.current?.click()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C84D46] hover:bg-[#AD3E38] text-white text-xs font-semibold cursor-pointer min-h-[40px]"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Re-upload Licence &amp; Resubmit
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Profile & Licence Details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-[#E6E3F1] shadow-[0_2px_10px_-2px_rgba(75,46,131,0.05)]">
            <h3 className="text-base font-semibold text-[#252238]">Business &amp; Licence Details</h3>
            <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-xs text-[#77748A]">Owner / Contact</dt>
                <dd className="font-medium text-[#252238] mt-0.5">{activeAccount.ownerName}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#77748A]">GSTIN</dt>
                <dd className="font-mono font-medium text-[#252238] mt-0.5 tabular-nums">
                  {activeAccount.gstin}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#77748A]">Email</dt>
                <dd className="font-medium text-[#252238] mt-0.5 break-all">{activeAccount.email}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#77748A]">Mobile</dt>
                <dd className="font-mono font-medium text-[#252238] mt-0.5 tabular-nums">
                  +91 {activeAccount.mobile}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#77748A]">Registered Address</dt>
                <dd className="font-medium text-[#252238] mt-0.5">
                  {activeAccount.address}, {activeAccount.city}, {activeAccount.state} —{' '}
                  <span className="font-mono tabular-nums">{activeAccount.pincode}</span>
                </dd>
              </div>
            </dl>

            <div className="mt-5 pt-5 border-t border-[#E6E3F1] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#EEECF8] text-[#4B2E83] flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#77748A]">{activeAccount.licenceDocument.licenceTypeLabel}</p>
                  <p className="text-sm font-semibold text-[#252238] truncate">
                    {activeAccount.licenceDocument.fileName}
                  </p>
                  {activeAccount.licenceDocument.fileSizeBytes > 0 && (
                    <p className="text-xs text-[#77748A] tabular-nums">
                      {formatFileSize(activeAccount.licenceDocument.fileSizeBytes)}
                      {activeAccount.licenceDocument.licenceNumber
                        ? ` · ${activeAccount.licenceDocument.licenceNumber}`
                        : ''}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Saved Products */}
          <div className="bg-white rounded-3xl p-6 border border-[#E6E3F1] shadow-[0_2px_10px_-2px_rgba(75,46,131,0.05)]">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h3 className="text-base font-semibold text-[#252238] flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-[#4B2E83]" />
                Saved Products ({savedProducts.length})
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="text-xs font-semibold text-[#4B2E83] hover:underline cursor-pointer"
              >
                Browse catalogue
              </button>
            </div>

            {savedProducts.length === 0 ? (
              <p className="text-sm text-[#77748A] py-4">
                No products saved yet. Bookmark items in the marketplace to compare them here.
              </p>
            ) : (
              <div className="divide-y divide-[#E6E3F1]">
                {savedProducts.map((p) => (
                  <div key={p.id} className="py-3 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(p.id)}
                      className="text-left min-w-0 flex-1 cursor-pointer group"
                    >
                      <p className="text-sm font-semibold text-[#252238] group-hover:text-[#4B2E83] truncate">
                        {p.brandName}
                      </p>
                      <p className="text-xs text-[#77748A] truncate">
                        {p.composition} · MRP {formatInr(p.mrp)}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveSaved(p.id)}
                      aria-label={`Remove ${p.brandName} from saved`}
                      className="p-2 rounded-lg text-[#77748A] hover:text-[#B8413A] hover:bg-[#FFF1F0] cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Feature Permissions + Activity */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-[#E6E3F1] shadow-[0_2px_10px_-2px_rgba(75,46,131,0.05)]">
            <h3 className="text-base font-semibold text-[#252238]">Account Access Matrix</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {permissions.map((perm) => (
                <li key={perm.label} className="flex items-start gap-2.5">
                  {perm.allowed ? (
                    <Check className="w-4 h-4 text-[#45A982] shrink-0 mt-0.5" />
                  ) : (
                    <Lock className="w-4 h-4 text-[#A9A5D2] shrink-0 mt-0.5" />
                  )}
                  <span className={perm.allowed ? 'text-[#252238]' : 'text-[#77748A]'}>
                    {perm.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E6E3F1] shadow-[0_2px_10px_-2px_rgba(75,46,131,0.05)]">
            <h3 className="text-base font-semibold text-[#252238]">
              Recent Enquiries &amp; Offers
            </h3>
            {myEnquiries.length === 0 && myOffers.length === 0 ? (
              <div className="mt-3 text-sm text-[#77748A]">
                <p>No enquiries or price offers submitted yet.</p>
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4B2E83] hover:underline cursor-pointer"
                >
                  Open Product Marketplace
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="mt-3 space-y-3">
                {myEnquiries.map((enq) => (
                  <div key={enq.id} className="p-3.5 rounded-2xl bg-[#F8F7FC] text-xs">
                    <div className="flex justify-between gap-2 font-semibold text-[#252238]">
                      <span>Enquiry · {enq.productName}</span>
                      <span className="text-[#287557]">{enq.status}</span>
                    </div>
                    <p className="mt-1 text-[#77748A] tabular-nums">
                      Qty: {enq.quantity} · {enq.deliveryCity}
                    </p>
                  </div>
                ))}
                {myOffers.map((off) => (
                  <div key={off.id} className="p-3.5 rounded-2xl bg-[#EEECF8]/60 text-xs">
                    <div className="flex justify-between gap-2 font-semibold text-[#252238]">
                      <span>Offer · {off.productName}</span>
                      <span className="text-[#4B2E83]">{off.status}</span>
                    </div>
                    <p className="mt-1 text-[#77748A] tabular-nums">
                      Qty: {off.quantity} · Offered {formatInr(off.offeredUnitPrice)}/unit
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-white p-4 border border-[#E6E3F1] flex items-start gap-3">
            <ShieldAlert className="w-4 h-4 text-[#4B2E83] shrink-0 mt-0.5" />
            <p className="text-xs text-[#77748A] leading-relaxed">
              Licensing, drug-sale permissions, product listing rules, and promotional compliance
              require review by a qualified Indian pharmaceutical regulatory professional.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
