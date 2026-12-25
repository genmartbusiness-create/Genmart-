/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import {
  AppRoute,
  BusinessAccount,
  BusinessType,
  Product,
  ProductEnquiry,
  ProductFilterState,
  ToastNotice,
  TradeOfferProposal,
} from './types/genmart';
import { MOCK_PRODUCTS } from './data/mockProducts';
import {
  loadEnquiries,
  loadOfferProposals,
  loadSavedProductIds,
  saveEnquiries,
  saveOfferProposals,
  saveSavedProductIds,
} from './lib/genmartService';
import { fetchBusiness, resubmitLicence, supabase } from './lib/supabase';
import { NavigationShell } from './components/NavigationShell';
import { LandingPage } from './components/LandingPage';
import { LoginView } from './components/LoginView';
import { RegisterView } from './components/RegisterView';
import { ProfileVerificationView } from './components/ProfileVerificationView';
import { MarketplaceView } from './components/MarketplaceView';
import { ProductDetailView } from './components/ProductDetailView';
import {
  EnquiryModal,
  MakeOfferModal,
  VerificationGateModal,
} from './components/ProductActionModals';
import { PhasePreviewView } from './components/PhasePreviewView';

const INITIAL_FILTERS: ProductFilterState = {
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

export default function App() {
  const [route, setRoute] = useState<AppRoute>('home');
  const [registerRolePreset, setRegisterRolePreset] = useState<BusinessType | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string>(MOCK_PRODUCTS[0].id);

  const [userId, setUserId] = useState<string | null>(null);
  const [activeAccount, setActiveAccount] = useState<BusinessAccount | null>(null);
  const [savedProductIds, setSavedProductIds] = useState<string[]>(() => loadSavedProductIds());
  const [enquiries, setEnquiries] = useState<ProductEnquiry[]>(() => loadEnquiries());
  const [offerProposals, setOfferProposals] = useState<TradeOfferProposal[]>(() =>
    loadOfferProposals()
  );
  const [filters, setFilters] = useState<ProductFilterState>(INITIAL_FILTERS);

  const [enquiryProduct, setEnquiryProduct] = useState<Product | null>(null);
  const [offerProduct, setOfferProduct] = useState<Product | null>(null);
  const [gateActionLabel, setGateActionLabel] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);

  const isVerified = activeAccount?.verificationStatus === 'verified';

  const selectedProduct = useMemo(
    () => MOCK_PRODUCTS.find((p) => p.id === selectedProductId) ?? MOCK_PRODUCTS[0],
    [selectedProductId]
  );

  const relatedProducts = useMemo(
    () =>
      MOCK_PRODUCTS.filter(
        (p) => p.category === selectedProduct.category && p.id !== selectedProduct.id
      ).slice(0, 4),
    [selectedProduct]
  );

  const savedProducts = useMemo(
    () => MOCK_PRODUCTS.filter((p) => savedProductIds.includes(p.id)),
    [savedProductIds]
  );

  const showToast = useCallback(
    (tone: ToastNotice['tone'], title: string, message?: string) => {
      setToast({ id: String(Date.now()), tone, title, message });
    },
    []
  );

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const navigate = useCallback((nextRoute: AppRoute) => {
    if (nextRoute !== 'register') {
      setRegisterRolePreset(null);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectRoleToRegister = useCallback((role: BusinessType) => {
    setRegisterRolePreset(role);
    setRoute('register');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenProduct = useCallback((productId: string) => {
    setSelectedProductId(productId);
    setRoute('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user.id ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!userId) return setActiveAccount(null);
    fetchBusiness(userId)
      .then((account) => {
        setActiveAccount(account);
        setRoute((r) => (r === 'login' ? (account ? 'profile' : 'register') : r));
      })
      .catch((err) => showToast('error', 'Could not load your account', err.message));
  }, [userId, showToast]);

  const handleLogout = useCallback(async () => {
    await supabase.auth.signOut();
    showToast('info', 'Signed out');
    setRoute('home');
  }, [showToast]);

  const handleResubmitLicence = useCallback(
    async (file: File) => {
      try {
        setActiveAccount(await resubmitLicence(file));
        showToast('success', 'Licence re-uploaded', 'Your application is pending review.');
      } catch (err) {
        showToast('error', 'Upload failed', (err as Error).message);
      }
    },
    [showToast]
  );

  const handleToggleSave = useCallback(
    (productId: string) => {
      setSavedProductIds((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        saveSavedProductIds(next);
        showToast(
          'info',
          exists ? 'Removed from saved products' : 'Saved to your list',
          exists ? undefined : 'View bookmarks anytime in your Profile.'
        );
        return next;
      });
    },
    [showToast]
  );

  const handleRequestEnquiry = useCallback(
    (product: Product) => {
      if (!isVerified) {
        setGateActionLabel('send supplier enquiries');
        return;
      }
      setEnquiryProduct(product);
    },
    [isVerified]
  );

  const handleRequestOffer = useCallback(
    (product: Product) => {
      if (!isVerified) {
        setGateActionLabel('make trade price offers');
        return;
      }
      setOfferProduct(product);
    },
    [isVerified]
  );

  const handleSubmitEnquiry = useCallback(
    (payload: { quantity: number; deliveryCity: string; note: string }) => {
      if (!enquiryProduct || !activeAccount) return;
      const newEnquiry: ProductEnquiry = {
        id: `gm-enq-${Date.now()}`,
        productId: enquiryProduct.id,
        productName: enquiryProduct.brandName,
        manufacturer: enquiryProduct.manufacturer,
        businessAccountId: activeAccount.id,
        businessName: activeAccount.businessName,
        quantity: payload.quantity,
        deliveryCity: payload.deliveryCity,
        note: payload.note,
        createdAt: new Date().toISOString(),
        status: 'Awaiting Supplier',
      };
      setEnquiries((prev) => {
        const next = [newEnquiry, ...prev];
        saveEnquiries(next);
        return next;
      });
      setEnquiryProduct(null);
      showToast(
        'success',
        `Enquiry submitted for ${newEnquiry.productName}`,
        'Target response window: 30 minutes (not a guarantee).'
      );
    },
    [enquiryProduct, activeAccount, showToast]
  );

  const handleSubmitOffer = useCallback(
    (payload: { quantity: number; offeredUnitPrice: number; note: string }) => {
      if (!offerProduct || !activeAccount) return;
      const newOffer: TradeOfferProposal = {
        id: `gm-off-${Date.now()}`,
        productId: offerProduct.id,
        productName: offerProduct.brandName,
        manufacturer: offerProduct.manufacturer,
        businessAccountId: activeAccount.id,
        businessName: activeAccount.businessName,
        quantity: payload.quantity,
        offeredUnitPrice: payload.offeredUnitPrice,
        listTradePrice: offerProduct.tradePrice,
        note: payload.note,
        createdAt: new Date().toISOString(),
        status: 'Under Review',
      };
      setOfferProposals((prev) => {
        const next = [newOffer, ...prev];
        saveOfferProposals(next);
        return next;
      });
      setOfferProduct(null);
      showToast(
        'success',
        `Offer submitted for ${newOffer.productName}`,
        'Saved in your Profile activity (Phase 1 demo mode).'
      );
    },
    [offerProduct, activeAccount, showToast]
  );

  return (
    <NavigationShell
      currentRoute={route}
      onNavigate={navigate}
      activeAccount={activeAccount}
    >
      {route === 'home' && (
        <LandingPage
          onNavigate={navigate}
          onSelectRoleToRegister={handleSelectRoleToRegister}
          onOpenProduct={handleOpenProduct}
          featuredProducts={MOCK_PRODUCTS}
          activeAccount={activeAccount}
        />
      )}

      {(route === 'login' || (route === 'register' && !userId)) && (
        <LoginView onNavigate={navigate} />
      )}

      {route === 'register' && userId && (
        <RegisterView
          initialRole={registerRolePreset}
          onRegisterComplete={setActiveAccount}
          onNavigate={navigate}
        />
      )}

      {route === 'profile' && (
        <ProfileVerificationView
          activeAccount={activeAccount}
          savedProducts={savedProducts}
          enquiries={enquiries}
          offerProposals={offerProposals}
          onNavigate={navigate}
          onOpenProduct={handleOpenProduct}
          onLogout={handleLogout}
          onResubmitLicence={handleResubmitLicence}
          onRemoveSaved={handleToggleSave}
        />
      )}

      {route === 'products' && (
        <MarketplaceView
          products={MOCK_PRODUCTS}
          activeAccount={activeAccount}
          savedProductIds={savedProductIds}
          filters={filters}
          onFiltersChange={setFilters}
          onOpenProduct={handleOpenProduct}
          onRequestEnquiry={handleRequestEnquiry}
          onRequestOffer={handleRequestOffer}
          onToggleSave={handleToggleSave}
          onNavigate={navigate}
        />
      )}

      {route === 'product-detail' && (
        <ProductDetailView
          product={selectedProduct}
          relatedProducts={relatedProducts}
          activeAccount={activeAccount}
          isSaved={savedProductIds.includes(selectedProduct.id)}
          onBack={() => navigate('products')}
          onOpenProduct={handleOpenProduct}
          onRequestEnquiry={handleRequestEnquiry}
          onRequestOffer={handleRequestOffer}
          onToggleSave={handleToggleSave}
          onNavigate={navigate}
        />
      )}

      {(route === 'requirements' || route === 'offers' || route === 'feed') && (
        <PhasePreviewView section={route} onNavigate={navigate} />
      )}

      {/* Modals */}
      {enquiryProduct && (
        <EnquiryModal
          product={enquiryProduct}
          defaultCity={activeAccount?.city ?? ''}
          onClose={() => setEnquiryProduct(null)}
          onSubmit={handleSubmitEnquiry}
        />
      )}

      {offerProduct && (
        <MakeOfferModal
          product={offerProduct}
          onClose={() => setOfferProduct(null)}
          onSubmit={handleSubmitOffer}
        />
      )}

      {gateActionLabel && (
        <VerificationGateModal
          activeAccount={activeAccount}
          actionLabel={gateActionLabel}
          onClose={() => setGateActionLabel(null)}
          onNavigate={navigate}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-18 md:bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:w-96 z-50 animate-fade-up"
        >
          <div className="bg-white rounded-2xl p-4 shadow-[0_12px_28px_-8px_rgba(37,34,56,0.22)] border border-[#E6E3F1] flex items-start gap-3">
            {toast.tone === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-[#45A982] shrink-0 mt-0.5" />
            ) : toast.tone === 'error' ? (
              <XCircle className="w-5 h-5 text-[#C84D46] shrink-0 mt-0.5" />
            ) : (
              <Info className="w-5 h-5 text-[#4B2E83] shrink-0 mt-0.5" />
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#252238]">{toast.title}</p>
              {toast.message && (
                <p className="mt-0.5 text-xs text-[#77748A] leading-snug">{toast.message}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="text-[#77748A] hover:text-[#252238] p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </NavigationShell>
  );
}
