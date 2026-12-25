import { BusinessType, ProductCategory } from '../types/genmart';

export interface BusinessRoleMeta {
  type: BusinessType;
  title: string;
  shortTitle: string;
  description: string;
  licenceTitle: string;
  licenceHint: string;
  licenceForms: string;
  accentHex: string;
  tintClass: string;
}

export const BUSINESS_ROLES: BusinessRoleMeta[] = [
  {
    type: 'manufacturer',
    title: 'Manufacturer',
    shortTitle: 'Manufacturers',
    description: 'Formulation plants, API buyers, and contract manufacturing units supplying pan-India.',
    licenceTitle: 'Manufacturing Licence',
    licenceHint: 'Upload a clear PDF, JPG, or PNG of your valid State or Central Drug Manufacturing Licence.',
    licenceForms: 'Form 25 / Form 28',
    accentHex: '#4B2E83',
    tintClass: 'bg-[#EEECF8] text-[#4B2E83]',
  },
  {
    type: 'pcd_company',
    title: 'PCD Company',
    shortTitle: 'PCD Companies',
    description: 'Marketing divisions and pharma franchise brands managing monopoly territories and partners.',
    licenceTitle: 'Wholesale Drug Licence',
    licenceHint: 'Upload your valid Wholesale Drug Licence for pharmaceutical marketing and distribution.',
    licenceForms: 'Form 20B & 21B',
    accentHex: '#45A982',
    tintClass: 'bg-[#E9F6F0] text-[#287557]',
  },
  {
    type: 'wholesaler',
    title: 'Wholesaler',
    shortTitle: 'Wholesalers',
    description: 'Stockists, C&F agents, and regional distributors moving institutional and retail volumes.',
    licenceTitle: 'Sale Licence (Wholesale)',
    licenceHint: 'Upload your active wholesale drug sale licence covering scheduled and non-scheduled formulations.',
    licenceForms: 'Form 20B & 21B',
    accentHex: '#6F68B5',
    tintClass: 'bg-[#EFEFF9] text-[#4B2E83]',
  },
  {
    type: 'chemist',
    title: 'Chemist',
    shortTitle: 'Chemists',
    description: 'Independent medical stores, hospital pharmacies, and retail chains sourcing verified stock.',
    licenceTitle: 'Sale Licence (Retail)',
    licenceHint: 'Upload your active retail drug sale licence issued by your State Drug Control Authority.',
    licenceForms: 'Form 20 & Form 21',
    accentHex: '#C84D46',
    tintClass: 'bg-[#FFF1F0] text-[#B8413A]',
  },
];

export const BUSINESS_ROLE_MAP: Record<BusinessType, BusinessRoleMeta> = BUSINESS_ROLES.reduce(
  (acc, item) => {
    acc[item.type] = item;
    return acc;
  },
  {} as Record<BusinessType, BusinessRoleMeta>
);

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Tablets',
  'Capsules',
  'Syrups',
  'Injections',
  'Ointments',
  'Drops',
  'Nutraceuticals',
  'Derma products',
];

export const INDIAN_STATES: string[] = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];
