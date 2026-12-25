export type BusinessType = 'manufacturer' | 'pcd_company' | 'wholesaler' | 'chemist';

export type VerificationStatus = 'pending' | 'verified' | 'rejected';

export type ProductCategory =
  | 'Tablets'
  | 'Capsules'
  | 'Syrups'
  | 'Injections'
  | 'Ointments'
  | 'Drops'
  | 'Nutraceuticals'
  | 'Derma products';

export type AvailabilityStatus = 'In Stock' | 'Low Stock' | 'Made to Order';

export type AppRoute =
  | 'home'
  | 'products'
  | 'product-detail'
  | 'login'
  | 'register'
  | 'profile'
  | 'requirements'
  | 'offers'
  | 'feed';

export interface LicenceDocument {
  fileName: string;
  fileSizeBytes: number;
  licenceTypeLabel: string;
  licenceNumber?: string;
  uploadedAt: string;
}

export interface BusinessAccount {
  id: string;
  businessType: BusinessType;
  ownerName: string;
  businessName: string;
  email: string;
  mobile: string;
  gstin: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  verificationStatus: VerificationStatus;
  rejectionReason?: string;
  licenceDocument: LicenceDocument;
  applicationRef: string;
  createdAt: string;
  updatedAt: string;
}

export interface BulkPriceTier {
  minQty: number;
  maxQty: number | null;
  pricePerUnit: number;
  label: string;
}

export interface Product {
  id: string;
  sku: string;
  brandName: string;
  composition: string;
  strength: string;
  dosageForm: string;
  category: ProductCategory;
  packSize: string;
  manufacturer: string;
  manufacturerLocation: string;
  manufacturerCert: string;
  therapeuticClass: string;
  mrp: number;
  tradePrice: number;
  moq: number;
  bulkTiers: BulkPriceTier[];
  expiryDate: string;
  shelfLifeMonths: number;
  availability: AvailabilityStatus;
  isRx: boolean;
  scheduleLabel?: string;
  storageCondition: string;
  hsnCode: string;
  gstPercent: number;
  imageUrl: string;
  imageTone: string;
  summary: string;
  unitLabel: string;
}

export interface ProductEnquiry {
  id: string;
  productId: string;
  productName: string;
  manufacturer: string;
  businessAccountId: string;
  businessName: string;
  quantity: number;
  deliveryCity: string;
  note: string;
  createdAt: string;
  status: 'Submitted' | 'Awaiting Supplier';
}

export interface TradeOfferProposal {
  id: string;
  productId: string;
  productName: string;
  manufacturer: string;
  businessAccountId: string;
  businessName: string;
  quantity: number;
  offeredUnitPrice: number;
  listTradePrice: number;
  note: string;
  createdAt: string;
  status: 'Under Review';
}

export interface ProductFilterState {
  search: string;
  category: ProductCategory | 'All';
  manufacturer: string;
  dosageForm: string;
  strength: string;
  availability: AvailabilityStatus | 'All';
  minMrp: string;
  maxMrp: string;
  sortBy: 'relevance' | 'mrp_asc' | 'mrp_desc' | 'moq_asc';
}

export interface RegistrationDraft {
  businessType: BusinessType;
  ownerName: string;
  businessName: string;
  email: string;
  mobile: string;
  gstin: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  licenceNumber: string;
  licenceDocument: LicenceDocument | null;
}

export interface ToastNotice {
  id: string;
  tone: 'success' | 'error' | 'info';
  title: string;
  message?: string;
}
