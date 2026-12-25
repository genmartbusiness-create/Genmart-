import { ArrowRight, ClipboardList, Newspaper, Tag } from 'lucide-react';
import { AppRoute } from '../types/genmart';

interface PhasePreviewViewProps {
  section: 'requirements' | 'offers' | 'feed';
  onNavigate: (route: AppRoute) => void;
}

const PREVIEW_COPY = {
  requirements: {
    phase: 'Phase 2 · Awaiting Phase 1 Approval',
    title: 'Requirements & Supplier Quotations',
    description:
      'In Phase 2, verified buyers will post stock requirements with a 30-minute target response countdown, while suppliers submit quotes for side-by-side price, MOQ, and delivery comparison.',
    highlights: [
      'Post requirement form with composition, dosage form, quantity, and delivery city',
      'Supplier dashboard for submitting competitive quotations',
      'Side-by-side buyer comparison table with shortlist workflow',
      '30-minute response target countdown (never auto-fulfilled)',
    ],
    icon: ClipboardList,
  },
  offers: {
    phase: 'Phase 2 · Awaiting Phase 1 Approval',
    title: 'Business Offers Marketplace',
    description:
      'In Phase 2, verified suppliers will browse and publish wholesale batch offers requiring admin approval before going live, with automatic date-based expiry filtering.',
    highlights: [
      'Admin-approved promotional wholesale offers only',
      'Automatic hiding of expired offers using date-based filtering',
      'Save offer and direct supplier enquiry actions',
      'No consumer checkout or online drug payments',
    ],
    icon: Tag,
  },
  feed: {
    phase: 'Phase 3 · Awaiting Earlier Phase Approval',
    title: 'Pharmaceutical Business Network Feed',
    description:
      'In Phase 3, verified manufacturers, PCD companies, wholesalers, and chemists will share product launches, company updates, and compliant B2B announcements.',
    highlights: [
      'Verified business badges and company updates feed',
      'Like, comment, follow, and report moderation controls',
      'Separate admin dashboard for licence verification & moderation',
      'No public-facing prescription drug promotion or cure claims',
    ],
    icon: Newspaper,
  },
};

export function PhasePreviewView({ section, onNavigate }: PhasePreviewViewProps) {
  const info = PREVIEW_COPY[section];
  const Icon = info.icon;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 animate-fade-up">
      <div className="bg-white rounded-3xl p-7 sm:p-10 border border-[#E6E3F1] shadow-[0_2px_10px_-2px_rgba(75,46,131,0.06)]">
        <div className="w-14 h-14 rounded-2xl bg-[#EEECF8] text-[#4B2E83] flex items-center justify-center">
          <Icon className="w-7 h-7" strokeWidth={1.8} />
        </div>

        <p className="mt-5 text-xs font-semibold text-[#4B2E83]">{info.phase}</p>
        <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#252238] tracking-tight">
          {info.title}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#77748A] leading-relaxed">
          {info.description}
        </p>

        <div className="mt-6 pt-5 border-t border-[#E6E3F1]">
          <h2 className="text-xs font-semibold text-[#77748A] mb-3">Planned scope for this module</h2>
          <ul className="space-y-2.5 text-sm text-[#252238]">
            {info.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#A9A5D2] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#4B2E83] hover:bg-[#3B236A] text-white text-sm font-semibold cursor-pointer min-h-[44px]"
          >
            Explore Phase 1 Marketplace
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="px-5 py-3 rounded-xl bg-[#EEECF8] hover:bg-[#E2DEF3] text-[#4B2E83] text-sm font-semibold cursor-pointer min-h-[44px]"
          >
            Business Verification
          </button>
        </div>
      </div>
    </div>
  );
}
