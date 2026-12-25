import { useState, useRef, FormEvent, ChangeEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Factory,
  FileText,
  Loader2,
  Store,
  Trash2,
  Truck,
  Upload,
} from 'lucide-react';
import {
  AppRoute,
  BusinessAccount,
  BusinessType,
  LicenceDocument,
  RegistrationDraft,
} from '../types/genmart';
import { BUSINESS_ROLES, BUSINESS_ROLE_MAP, INDIAN_STATES } from '../data/indianStates';
import {
  formatFileSize,
  isValidEmail,
  isValidGstin,
  isValidIndianMobile,
  isValidPincode,
} from '../lib/genmartService';
import { registerBusiness } from '../lib/supabase';

interface RegisterViewProps {
  initialRole: BusinessType | null;
  onRegisterComplete: (account: BusinessAccount) => void;
  onNavigate: (route: AppRoute) => void;
}

const ROLE_ICON_MAP = {
  manufacturer: Factory,
  pcd_company: Building2,
  wholesaler: Truck,
  chemist: Store,
};

export function RegisterView({
  initialRole,
  onRegisterComplete,
  onNavigate,
}: RegisterViewProps) {
  const [step, setStep] = useState<'role' | 'form' | 'success'>(initialRole ? 'form' : 'role');
  const [draft, setDraft] = useState<RegistrationDraft>({
    businessType: initialRole ?? 'wholesaler',
    ownerName: '',
    businessName: '',
    email: '',
    mobile: '',
    gstin: '',
    address: '',
    city: '',
    state: 'Maharashtra',
    pincode: '',
    licenceNumber: '',
    licenceDocument: null,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [createdAccount, setCreatedAccount] = useState<BusinessAccount | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const licenceFile = useRef<File | null>(null);

  const selectedRole = BUSINESS_ROLE_MAP[draft.businessType];

  const updateField = <K extends keyof RegistrationDraft>(key: K, value: RegistrationDraft[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        licenceDocument: 'File must be 5 MB or smaller (PDF, JPG, or PNG).',
      }));
      return;
    }
    const doc: LicenceDocument = {
      fileName: file.name,
      fileSizeBytes: file.size,
      licenceTypeLabel: selectedRole.licenceTitle,
      licenceNumber: draft.licenceNumber.trim() || undefined,
      uploadedAt: new Date().toISOString(),
    };
    licenceFile.current = file;
    updateField('licenceDocument', doc);
  };

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (draft.ownerName.trim().length < 2) next.ownerName = 'Enter the owner or authorized person name.';
    if (draft.businessName.trim().length < 2) next.businessName = 'Enter the registered business name.';
    if (!isValidEmail(draft.email)) next.email = 'Enter a valid business email address.';
    if (!isValidIndianMobile(draft.mobile)) next.mobile = 'Enter a valid 10-digit Indian mobile number.';
    if (!isValidGstin(draft.gstin))
      next.gstin = 'Enter a valid 15-character GSTIN (e.g. 27AABCS1429B1Z5).';
    if (draft.address.trim().length < 5) next.address = 'Enter your registered business street address.';
    if (draft.city.trim().length < 2) next.city = 'Enter your city or district.';
    if (!draft.state) next.state = 'Select your state or union territory.';
    if (!isValidPincode(draft.pincode)) next.pincode = 'Enter a valid 6-digit Indian pincode.';
    if (!draft.licenceDocument) {
      next.licenceDocument = `Please upload your ${selectedRole.licenceTitle} (${selectedRole.licenceForms}).`;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate() || !licenceFile.current) return;
    setSubmitting(true);
    try {
      const account = await registerBusiness(draft, licenceFile.current);
      setCreatedAccount(account);
      onRegisterComplete(account);
      setStep('success');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      window.alert(`Could not submit: ${(err as Error).message}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (step === 'success' && createdAccount) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 animate-fade-up">
        <div className="bg-white rounded-3xl p-6 sm:p-10 text-center border border-[#E6E3F1] shadow-[0_2px_10px_-2px_rgba(75,46,131,0.06)]">
          <div className="w-16 h-16 rounded-2xl bg-[#E9F6F0] text-[#45A982] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <p className="mt-5 text-xs font-semibold text-[#9A6008]">Verification Status · Pending Review</p>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#252238]">
            Registration submitted
          </h1>
          <p className="mt-3 text-sm text-[#77748A] leading-relaxed max-w-md mx-auto">
            Thank you, <strong>{createdAccount.ownerName}</strong>. Your application for{' '}
            <strong>{createdAccount.businessName}</strong> has been submitted with{' '}
            <strong>Pending</strong> verification status.
          </p>

          <div className="mt-6 rounded-2xl bg-[#F8F7FC] border border-[#E6E3F1] p-4 text-left space-y-2 text-xs sm:text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-[#77748A]">Reference ID</span>
              <span className="font-mono font-semibold text-[#4B2E83] tabular-nums">
                {createdAccount.applicationRef}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#77748A]">Business Type</span>
              <span className="font-medium text-[#252238]">
                {BUSINESS_ROLE_MAP[createdAccount.businessType].title}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#77748A]">GSTIN</span>
              <span className="font-mono text-[#252238] tabular-nums">{createdAccount.gstin}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#77748A]">Uploaded Document</span>
              <span className="font-medium text-[#252238] truncate max-w-[200px]">
                {createdAccount.licenceDocument.fileName}
              </span>
            </div>
          </div>

          <p className="mt-4 text-xs text-[#77748A] leading-relaxed">
            While pending, you can browse public catalogue details.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#4B2E83] hover:bg-[#3B236A] text-white text-sm font-semibold cursor-pointer min-h-[44px]"
            >
              View Verification Status
            </button>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#EEECF8] hover:bg-[#E2DEF3] text-[#4B2E83] text-sm font-semibold cursor-pointer min-h-[44px]"
            >
              Browse Public Catalogue
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 animate-fade-up">
      <button
        type="button"
        onClick={() => (step === 'form' ? setStep('role') : onNavigate('home'))}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#77748A] hover:text-[#4B2E83] mb-6 cursor-pointer min-h-[40px]"
      >
        <ArrowLeft className="w-4 h-4" />
        {step === 'form' ? 'Change business type' : 'Back to Home'}
      </button>

      {/* Progress indicator */}
      <div className="flex items-center gap-3 text-xs font-medium text-[#77748A] mb-3">
        <span className={step === 'role' ? 'text-[#4B2E83] font-semibold' : 'text-[#287557]'}>
          01. Business Type
        </span>
        <span aria-hidden="true">·</span>
        <span className={step === 'form' ? 'text-[#4B2E83] font-semibold' : ''}>
          02. Details &amp; Licence
        </span>
        <span aria-hidden="true">·</span>
        <span>03. Verification</span>
      </div>

      {step === 'role' ? (
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#252238] tracking-tight">
            What type of pharmaceutical business are you?
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#77748A]">
            Select your primary role so GENMART can request the matching Indian drug licence.
          </p>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BUSINESS_ROLES.map((role) => {
              const Icon = ROLE_ICON_MAP[role.type];
              const isSelected = draft.businessType === role.type;
              return (
                <button
                  key={role.type}
                  type="button"
                  onClick={() => {
                    updateField('businessType', role.type);
                    updateField('licenceDocument', null);
                    setStep('form');
                  }}
                  className={`text-left p-6 rounded-2xl bg-white border transition-all duration-200 cursor-pointer hover:shadow-[0_12px_28px_-8px_rgba(75,46,131,0.12)] ${
                    isSelected
                      ? 'border-[#4B2E83] ring-2 ring-[#A9A5D2]/40'
                      : 'border-[#E6E3F1] hover:border-[#A9A5D2]'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${role.tintClass}`}>
                    <Icon className="w-6 h-6" strokeWidth={1.8} />
                  </div>
                  <h2 className="mt-4 text-lg font-semibold text-[#252238] flex items-center justify-between gap-2">
                    <span>{role.title}</span>
                    <ArrowRight className="w-4 h-4 text-[#77748A]" />
                  </h2>
                  <p className="mt-1.5 text-sm text-[#77748A] leading-relaxed">
                    {role.description}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#E6E3F1] text-xs font-medium text-[#4B2E83]">
                    Required: {role.licenceTitle} ({role.licenceForms})
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E3F1] shadow-[0_2px_10px_-2px_rgba(75,46,131,0.06)] space-y-6"
        >
          <div className="pb-5 border-b border-[#E6E3F1] flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#4B2E83]">
                {selectedRole.title} Registration
              </p>
              <h1 className="mt-1 text-2xl font-bold text-[#252238]">
                Business details &amp; licence upload
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-[#77748A]">
                All new registrations start in Pending status until licence review is completed.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStep('role')}
              className="text-xs font-semibold text-[#4B2E83] hover:underline cursor-pointer"
            >
              Switch role
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label htmlFor="reg-owner" className="block text-sm font-medium text-[#252238] mb-1.5">
                Owner name
              </label>
              <input
                id="reg-owner"
                type="text"
                value={draft.ownerName}
                onChange={(e) => updateField('ownerName', e.target.value)}
                placeholder="e.g. Rajesh Sharma"
                className="w-full h-11 px-3.5 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] focus:border-[#4B2E83] focus:bg-white focus:outline-none text-sm"
              />
              {errors.ownerName && <p className="mt-1 text-xs text-[#B8413A]">{errors.ownerName}</p>}
            </div>

            <div>
              <label htmlFor="reg-business" className="block text-sm font-medium text-[#252238] mb-1.5">
                Business name
              </label>
              <input
                id="reg-business"
                type="text"
                value={draft.businessName}
                onChange={(e) => updateField('businessName', e.target.value)}
                placeholder="e.g. Sharma Pharma Agencies"
                className="w-full h-11 px-3.5 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] focus:border-[#4B2E83] focus:bg-white focus:outline-none text-sm"
              />
              {errors.businessName && <p className="mt-1 text-xs text-[#B8413A]">{errors.businessName}</p>}
            </div>

            <div>
              <label htmlFor="reg-email" className="block text-sm font-medium text-[#252238] mb-1.5">
                Business email
              </label>
              <input
                id="reg-email"
                type="email"
                value={draft.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="contact@yourpharma.in"
                className="w-full h-11 px-3.5 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] focus:border-[#4B2E83] focus:bg-white focus:outline-none text-sm"
              />
              {errors.email && <p className="mt-1 text-xs text-[#B8413A]">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="reg-mobile" className="block text-sm font-medium text-[#252238] mb-1.5">
                Mobile number
              </label>
              <input
                id="reg-mobile"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={draft.mobile}
                onChange={(e) => updateField('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="10-digit Indian mobile"
                className="w-full h-11 px-3.5 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] focus:border-[#4B2E83] focus:bg-white focus:outline-none text-sm font-mono tabular-nums"
              />
              {errors.mobile && <p className="mt-1 text-xs text-[#B8413A]">{errors.mobile}</p>}
            </div>

            <div>
              <label htmlFor="reg-gstin" className="block text-sm font-medium text-[#252238] mb-1.5">
                GSTIN
              </label>
              <input
                id="reg-gstin"
                type="text"
                maxLength={15}
                value={draft.gstin}
                onChange={(e) => updateField('gstin', e.target.value.toUpperCase().replace(/[^0-9A-Z]/g, ''))}
                placeholder="27AABCS1429B1Z5"
                className="w-full h-11 px-3.5 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] focus:border-[#4B2E83] focus:bg-white focus:outline-none text-sm font-mono tabular-nums"
              />
              {errors.gstin && <p className="mt-1 text-xs text-[#B8413A]">{errors.gstin}</p>}
            </div>

            <div>
              <label htmlFor="reg-licence-no" className="block text-sm font-medium text-[#252238] mb-1.5">
                Drug licence number (optional)
              </label>
              <input
                id="reg-licence-no"
                type="text"
                value={draft.licenceNumber}
                onChange={(e) => updateField('licenceNumber', e.target.value)}
                placeholder="e.g. MH-PZ4-20B-114982"
                className="w-full h-11 px-3.5 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] focus:border-[#4B2E83] focus:bg-white focus:outline-none text-sm font-mono tabular-nums"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="reg-address" className="block text-sm font-medium text-[#252238] mb-1.5">
                Business address
              </label>
              <input
                id="reg-address"
                type="text"
                value={draft.address}
                onChange={(e) => updateField('address', e.target.value)}
                placeholder="Shop / Unit / Industrial Estate / Street"
                className="w-full h-11 px-3.5 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] focus:border-[#4B2E83] focus:bg-white focus:outline-none text-sm"
              />
              {errors.address && <p className="mt-1 text-xs text-[#B8413A]">{errors.address}</p>}
            </div>

            <div>
              <label htmlFor="reg-city" className="block text-sm font-medium text-[#252238] mb-1.5">
                City
              </label>
              <input
                id="reg-city"
                type="text"
                value={draft.city}
                onChange={(e) => updateField('city', e.target.value)}
                placeholder="e.g. Pune"
                className="w-full h-11 px-3.5 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] focus:border-[#4B2E83] focus:bg-white focus:outline-none text-sm"
              />
              {errors.city && <p className="mt-1 text-xs text-[#B8413A]">{errors.city}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="reg-state" className="block text-sm font-medium text-[#252238] mb-1.5">
                  State
                </label>
                <select
                  id="reg-state"
                  value={draft.state}
                  onChange={(e) => updateField('state', e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] focus:border-[#4B2E83] focus:bg-white focus:outline-none text-sm"
                >
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                {errors.state && <p className="mt-1 text-xs text-[#B8413A]">{errors.state}</p>}
              </div>

              <div>
                <label htmlFor="reg-pincode" className="block text-sm font-medium text-[#252238] mb-1.5">
                  Pincode
                </label>
                <input
                  id="reg-pincode"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={draft.pincode}
                  onChange={(e) => updateField('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="411037"
                  className="w-full h-11 px-3.5 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] focus:border-[#4B2E83] focus:bg-white focus:outline-none text-sm font-mono tabular-nums"
                />
                {errors.pincode && <p className="mt-1 text-xs text-[#B8413A]">{errors.pincode}</p>}
              </div>
            </div>
          </div>

          {/* Role-Specific Licence Upload */}
          <div className="pt-4 border-t border-[#E6E3F1]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <h2 className="text-sm font-semibold text-[#252238]">
                {selectedRole.licenceTitle} Upload ({selectedRole.licenceForms})
              </h2>
              <span className="text-xs text-[#77748A]">PDF, JPG or PNG · max 5 MB</span>
            </div>
            <p className="text-xs text-[#77748A] mb-3">{selectedRole.licenceHint}</p>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="hidden"
            />

            {draft.licenceDocument ? (
              <div className="rounded-2xl bg-[#E9F6F0] border border-[#BFE6D5] p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-white text-[#287557] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#252238] truncate">
                      {draft.licenceDocument.fileName}
                    </p>
                    <p className="text-xs text-[#287557] tabular-nums">
                      {formatFileSize(draft.licenceDocument.fileSizeBytes)} · Ready for submission
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    updateField('licenceDocument', null);
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                  aria-label="Remove uploaded document"
                  className="p-2 rounded-lg text-[#77748A] hover:text-[#B8413A] hover:bg-white transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full rounded-2xl border-2 border-dashed border-[#A9A5D2] hover:border-[#4B2E83] bg-[#F8F7FC] hover:bg-[#EEECF8]/60 p-6 flex flex-col items-center justify-center text-center transition-colors cursor-pointer"
              >
                <div className="w-11 h-11 rounded-xl bg-white text-[#4B2E83] flex items-center justify-center shadow-sm mb-2.5">
                  <Upload className="w-5 h-5" />
                </div>
                <span className="text-sm font-semibold text-[#4B2E83]">Upload document</span>
                <span className="mt-1 text-xs text-[#77748A]">
                  Select your {selectedRole.licenceTitle.toLowerCase()} from this device (stored
                  locally in demo mode)
                </span>
              </button>
            )}

            {errors.licenceDocument && (
              <p role="alert" className="mt-2 text-xs font-medium text-[#B8413A]">
                {errors.licenceDocument}
              </p>
            )}
          </div>

          {/* Regulatory Compliance Note */}
          <p className="text-xs text-[#77748A] leading-relaxed bg-[#F8F7FC] rounded-xl p-3.5 border border-[#E6E3F1]">
            <strong>Compliance note:</strong> Licensing, drug-sale permissions, product listing
            rules, and promotional compliance require review by a qualified Indian pharmaceutical
            regulatory professional.
          </p>

          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="text-sm font-medium text-[#77748A] hover:text-[#4B2E83] cursor-pointer py-2"
            >
              Already registered? Login
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#4B2E83] hover:bg-[#3B236A] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[46px]"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting registration...
                </>
              ) : (
                <>
                  Submit Registration
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
