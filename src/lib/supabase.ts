import { createClient } from '@supabase/supabase-js';
import { BusinessAccount, RegistrationDraft } from '../types/genmart';
import { BUSINESS_ROLE_MAP } from '../data/indianStates';

// Publishable key: safe in the browser. Row level security protects the data.
export const supabase = createClient(
  'https://fzqffqlkqjipjwuzoxxz.supabase.co',
  'sb_publishable_fj1MquES6bD4p6A1yXKD3A__-nF5ghv'
);

export async function fetchBusiness(userId: string): Promise<BusinessAccount | null> {
  const { data: r, error } = await supabase.from('businesses').select('*').eq('id', userId).maybeSingle();
  if (error) throw error;
  if (!r) return null;
  return {
    id: r.id,
    businessType: r.business_type,
    ownerName: r.owner_name,
    businessName: r.business_name,
    email: r.email,
    mobile: r.mobile,
    gstin: r.gstin,
    address: r.address,
    city: r.city,
    state: r.state,
    pincode: r.pincode,
    verificationStatus: r.verification_status,
    rejectionReason: r.rejection_reason ?? undefined,
    licenceDocument: {
      fileName: r.licence_path.split('/').pop()!.replace(/^\d+-/, ''),
      fileSizeBytes: 0,
      licenceTypeLabel: BUSINESS_ROLE_MAP[r.business_type as BusinessAccount['businessType']].licenceTitle,
      licenceNumber: r.licence_number ?? undefined,
      uploadedAt: r.updated_at,
    },
    applicationRef: `GM-${r.id.slice(0, 8).toUpperCase()}`,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  };
}

async function currentUser() {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) throw new Error('Please log in again.');
  return data.user;
}

async function uploadLicence(userId: string, file: File) {
  const path = `${userId}/${Date.now()}-${file.name.replace(/[^\w.-]/g, '_')}`;
  const { error } = await supabase.storage.from('licences').upload(path, file);
  if (error) throw error;
  return path;
}

export async function registerBusiness(d: RegistrationDraft, file: File): Promise<BusinessAccount> {
  const user = await currentUser();
  const licence_path = await uploadLicence(user.id, file);
  const { error } = await supabase.from('businesses').insert({
    id: user.id,
    business_type: d.businessType,
    owner_name: d.ownerName.trim(),
    business_name: d.businessName.trim(),
    email: user.email,
    mobile: d.mobile.replace(/\D/g, '').slice(-10),
    gstin: d.gstin.trim().toUpperCase(),
    address: d.address.trim(),
    city: d.city.trim(),
    state: d.state,
    pincode: d.pincode.trim(),
    licence_number: d.licenceNumber.trim() || null,
    licence_path,
  });
  if (error) throw error;
  return (await fetchBusiness(user.id))!;
}

export async function resubmitLicence(file: File): Promise<BusinessAccount> {
  const user = await currentUser();
  const licence_path = await uploadLicence(user.id, file);
  const { error } = await supabase.from('businesses').update({ licence_path }).eq('id', user.id);
  if (error) throw error;
  return (await fetchBusiness(user.id))!;
}
