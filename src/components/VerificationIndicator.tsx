import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import { VerificationStatus } from '../types/genmart';

interface VerificationIndicatorProps {
  status: VerificationStatus;
  compact?: boolean;
}

export function VerificationIndicator({ status, compact = false }: VerificationIndicatorProps) {
  if (status === 'verified') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-medium text-[#287557] whitespace-nowrap shrink-0 ${
          compact ? 'text-xs' : 'text-sm'
        }`}
      >
        <CheckCircle2 className={compact ? 'w-3.5 h-3.5 text-[#45A982]' : 'w-4 h-4 text-[#45A982]'} />
        Verified Business
      </span>
    );
  }

  if (status === 'rejected') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-medium text-[#B8413A] whitespace-nowrap shrink-0 ${
          compact ? 'text-xs' : 'text-sm'
        }`}
      >
        <XCircle className={compact ? 'w-3.5 h-3.5 text-[#FF8B83]' : 'w-4 h-4 text-[#FF8B83]'} />
        Verification Rejected
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium text-[#9A6008] whitespace-nowrap shrink-0 ${
        compact ? 'text-xs' : 'text-sm'
      }`}
    >
      <Clock className={compact ? 'w-3.5 h-3.5 text-[#C27B12]' : 'w-4 h-4 text-[#C27B12]'} />
      Pending Review
    </span>
  );
}
