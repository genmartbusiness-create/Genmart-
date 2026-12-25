import {
  BusinessAccount,
  LicenceDocument,
  ProductEnquiry,
  RegistrationDraft,
  TradeOfferProposal,
  VerificationStatus,
} from '../types/genmart';
import { BUSINESS_ROLE_MAP } from '../data/indianStates';
import { DEMO_ACCOUNTS } from '../data/mockAccounts';

/**
 * Local frontend state repository for Phase 1.
 * Structured so future Supabase Auth, PostgreSQL, and Storage calls
 * can replace these methods without modifying UI components.
 */
const STORAGE_KEYS = {
  accounts: 'genmart_p1_accounts_v1',
  sessionAccountId: 'genmart_p1_session_id_v1',
  savedProductIds: 'genmart_p1_saved_products_v1',
  enquiries: 'genmart_p1_enquiries_v1',
  offers: 'genmart_p1_offers_v1',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota restrictions gracefully in private browsing.
  }
}

export function loadAccounts(): BusinessAccount[] {
  const stored = safeRead<BusinessAccount[] | null>(STORAGE_KEYS.accounts, null);
  if (!stored || stored.length === 0) {
    safeWrite(STORAGE_KEYS.accounts, DEMO_ACCOUNTS);
    return DEMO_ACCOUNTS;
  }
  return stored;
}

export function saveAccounts(accounts: BusinessAccount[]): void {
  safeWrite(STORAGE_KEYS.accounts, accounts);
}

export function loadSessionAccountId(): string | null {
  return safeRead<string | null>(STORAGE_KEYS.sessionAccountId, null);
}

export function saveSessionAccountId(id: string | null): void {
  if (id === null) {
    try {
      window.localStorage.removeItem(STORAGE_KEYS.sessionAccountId);
    } catch {
      // Ignore storage error
    }
    return;
  }
  safeWrite(STORAGE_KEYS.sessionAccountId, id);
}

export function loadSavedProductIds(): string[] {
  return safeRead<string[]>(STORAGE_KEYS.savedProductIds, ['gm-p-001', 'gm-p-004']);
}

export function saveSavedProductIds(ids: string[]): void {
  safeWrite(STORAGE_KEYS.savedProductIds, ids);
}

export function loadEnquiries(): ProductEnquiry[] {
  return safeRead<ProductEnquiry[]>(STORAGE_KEYS.enquiries, []);
}

export function saveEnquiries(enquiries: ProductEnquiry[]): void {
  safeWrite(STORAGE_KEYS.enquiries, enquiries);
}

export function loadOfferProposals(): TradeOfferProposal[] {
  return safeRead<TradeOfferProposal[]>(STORAGE_KEYS.offers, []);
}

export function saveOfferProposals(offers: TradeOfferProposal[]): void {
  safeWrite(STORAGE_KEYS.offers, offers);
}

export function generateDemoOtp(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export function formatInr(amount: number, showDecimals = true): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(amount);
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function buildNewBusinessAccount(draft: RegistrationDraft): BusinessAccount {
  const role = BUSINESS_ROLE_MAP[draft.businessType];
  const now = new Date().toISOString();
  const refDigits = String(Math.floor(1000 + Math.random() * 8999));
  const fallbackDoc: LicenceDocument = draft.licenceDocument ?? {
    fileName: `${draft.businessType}_licence_uploaded.pdf`,
    fileSizeBytes: 245000,
    licenceTypeLabel: role.licenceTitle,
    licenceNumber: draft.licenceNumber.trim() || undefined,
    uploadedAt: now,
  };

  return {
    id: `gm-acc-${Date.now()}`,
    businessType: draft.businessType,
    ownerName: draft.ownerName.trim(),
    businessName: draft.businessName.trim(),
    email: draft.email.trim().toLowerCase(),
    mobile: draft.mobile.replace(/\D/g, '').slice(-10),
    gstin: draft.gstin.trim().toUpperCase(),
    address: draft.address.trim(),
    city: draft.city.trim(),
    state: draft.state,
    pincode: draft.pincode.trim(),
    verificationStatus: 'pending',
    licenceDocument: {
      ...fallbackDoc,
      licenceTypeLabel: role.licenceTitle,
      licenceNumber: draft.licenceNumber.trim() || fallbackDoc.licenceNumber,
    },
    applicationRef: `GM-2026-${refDigits}`,
    createdAt: now,
    updatedAt: now,
  };
}

export function updateAccountVerificationStatus(
  accounts: BusinessAccount[],
  accountId: string,
  status: VerificationStatus,
  rejectionReason?: string
): BusinessAccount[] {
  const now = new Date().toISOString();
  return accounts.map((acc) => {
    if (acc.id !== accountId) return acc;
    return {
      ...acc,
      verificationStatus: status,
      rejectionReason:
        status === 'rejected'
          ? rejectionReason ??
            'Uploaded licence document requires clearer visibility of the licence number and validity date.'
          : undefined,
      updatedAt: now,
    };
  });
}

export function isValidEmail(val: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
}

export function isValidIndianMobile(val: string): boolean {
  const digits = val.replace(/\D/g, '');
  return /^[6-9]\d{9}$/.test(digits);
}

export function isValidGstin(val: string): boolean {
  return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(val.trim().toUpperCase());
}

export function isValidPincode(val: string): boolean {
  return /^[1-9][0-9]{5}$/.test(val.trim());
}
