import { useState, FormEvent } from 'react';
import { Loader2, Lock, X } from 'lucide-react';
import { AppRoute, BusinessAccount, Product } from '../types/genmart';
import { formatInr } from '../lib/genmartService';

interface MakeOfferModalProps {
  product: Product;
  onClose: () => void;
  onSubmit: (payload: { quantity: number; offeredUnitPrice: number; note: string }) => void;
}

export function MakeOfferModal({ product, onClose, onSubmit }: MakeOfferModalProps) {
  const [quantity, setQuantity] = useState(String(product.moq));
  const [offeredPrice, setOfferedPrice] = useState(String(product.tradePrice));
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const qtyNum = Number(quantity);
  const priceNum = Number(offeredPrice);
  const estimatedTotal =
    !Number.isNaN(qtyNum) && !Number.isNaN(priceNum) && qtyNum > 0 && priceNum > 0
      ? qtyNum * priceNum
      : 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (Number.isNaN(qtyNum) || qtyNum < 1) {
      setError('Enter a valid quantity of at least 1.');
      return;
    }
    if (Number.isNaN(priceNum) || priceNum <= 0) {
      setError('Enter a valid offered unit price in ₹.');
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      onSubmit({ quantity: Math.floor(qtyNum), offeredUnitPrice: priceNum, note: note.trim() });
      setSubmitting(false);
    }, 400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Make offer for ${product.brandName}`}
    >
      <div className="absolute inset-0 bg-[#252238]/50 backdrop-blur-xs" onClick={onClose} />
      <form
        onSubmit={handleSubmit}
        noValidate
        className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl space-y-4 pb-safe animate-fade-up"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#4B2E83]">Make Trade Offer</p>
            <h2 className="text-lg font-bold text-[#252238]">{product.brandName}</h2>
            <p className="text-xs text-[#77748A]">
              List trade price: <span className="font-mono">{formatInr(product.tradePrice)}</span> /{' '}
              {product.unitLabel} · MOQ {product.moq}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-[#77748A] hover:bg-[#F8F7FC] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="offer-qty" className="block text-xs font-medium text-[#252238] mb-1">
              Quantity ({product.unitLabel}s)
            </label>
            <input
              id="offer-qty"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full h-11 px-3 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] font-mono text-sm tabular-nums focus:border-[#4B2E83] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="offer-price" className="block text-xs font-medium text-[#252238] mb-1">
              Offered price (₹)
            </label>
            <input
              id="offer-price"
              type="number"
              min="1"
              step="0.5"
              value={offeredPrice}
              onChange={(e) => setOfferedPrice(e.target.value)}
              className="w-full h-11 px-3 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] font-mono text-sm tabular-nums focus:border-[#4B2E83] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="offer-note" className="block text-xs font-medium text-[#252238] mb-1">
            Additional note (optional)
          </label>
          <textarea
            id="offer-note"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Delivery schedule, batch preference, or freight notes..."
            className="w-full p-3 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] text-sm focus:border-[#4B2E83] focus:outline-none resize-none"
          />
        </div>

        {estimatedTotal > 0 && (
          <div className="rounded-xl bg-[#EEECF8] px-4 py-3 flex items-center justify-between text-xs">
            <span className="text-[#252238]">Estimated order value (excl. GST)</span>
            <span className="font-mono font-bold text-[#4B2E83] text-sm tabular-nums">
              {formatInr(estimatedTotal)}
            </span>
          </div>
        )}

        {error && (
          <p role="alert" className="text-xs font-medium text-[#B8413A]">
            {error}
          </p>
        )}

        <div className="flex items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 h-11 rounded-xl bg-[#F8F7FC] hover:bg-[#EEECF8] text-[#252238] text-sm font-semibold cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 h-11 rounded-xl bg-[#4B2E83] hover:bg-[#3B236A] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            Submit Offer
          </button>
        </div>
      </form>
    </div>
  );
}

interface EnquiryModalProps {
  product: Product;
  defaultCity: string;
  onClose: () => void;
  onSubmit: (payload: { quantity: number; deliveryCity: string; note: string }) => void;
}

export function EnquiryModal({ product, defaultCity, onClose, onSubmit }: EnquiryModalProps) {
  const [quantity, setQuantity] = useState(String(product.moq));
  const [deliveryCity, setDeliveryCity] = useState(defaultCity);
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const qtyNum = Number(quantity);
    if (Number.isNaN(qtyNum) || qtyNum < 1) {
      setError('Enter a valid required quantity.');
      return;
    }
    if (deliveryCity.trim().length < 2) {
      setError('Enter your delivery city.');
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      onSubmit({
        quantity: Math.floor(qtyNum),
        deliveryCity: deliveryCity.trim(),
        note: note.trim(),
      });
      setSubmitting(false);
    }, 400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Send enquiry for ${product.brandName}`}
    >
      <div className="absolute inset-0 bg-[#252238]/50 backdrop-blur-xs" onClick={onClose} />
      <form
        onSubmit={handleSubmit}
        noValidate
        className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl space-y-4 pb-safe animate-fade-up"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#4B2E83]">Send Supplier Enquiry</p>
            <h2 className="text-lg font-bold text-[#252238]">{product.brandName}</h2>
            <p className="text-xs text-[#77748A]">{product.manufacturer}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-[#77748A] hover:bg-[#F8F7FC] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="enq-qty" className="block text-xs font-medium text-[#252238] mb-1">
              Required qty ({product.unitLabel}s)
            </label>
            <input
              id="enq-qty"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full h-11 px-3 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] font-mono text-sm tabular-nums focus:border-[#4B2E83] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="enq-city" className="block text-xs font-medium text-[#252238] mb-1">
              Delivery city
            </label>
            <input
              id="enq-city"
              type="text"
              value={deliveryCity}
              onChange={(e) => setDeliveryCity(e.target.value)}
              placeholder="e.g. Pune"
              className="w-full h-11 px-3 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] text-sm focus:border-[#4B2E83] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="enq-note" className="block text-xs font-medium text-[#252238] mb-1">
            Additional note (optional)
          </label>
          <textarea
            id="enq-note"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Share GST billing requirements or preferred batch expiry..."
            className="w-full p-3 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] text-sm focus:border-[#4B2E83] focus:outline-none resize-none"
          />
        </div>

        <p className="text-[11px] text-[#77748A]">
          Our 30-minute response window is a target, not a guarantee. Saved locally in Phase 1 demo mode.
        </p>

        {error && (
          <p role="alert" className="text-xs font-medium text-[#B8413A]">
            {error}
          </p>
        )}

        <div className="flex items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 h-11 rounded-xl bg-[#F8F7FC] hover:bg-[#EEECF8] text-[#252238] text-sm font-semibold cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 h-11 rounded-xl bg-[#4B2E83] hover:bg-[#3B236A] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            Submit Enquiry
          </button>
        </div>
      </form>
    </div>
  );
}

interface VerificationGateModalProps {
  activeAccount: BusinessAccount | null;
  actionLabel: string;
  onClose: () => void;
  onNavigate: (route: AppRoute) => void;
}

export function VerificationGateModal({
  activeAccount,
  actionLabel,
  onClose,
  onNavigate,
}: VerificationGateModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Verified business required"
    >
      <div className="absolute inset-0 bg-[#252238]/50 backdrop-blur-xs" onClick={onClose} />
      <div className="relative w-full max-w-sm bg-white rounded-3xl p-6 text-center shadow-2xl animate-fade-up">
        <div className="w-12 h-12 rounded-2xl bg-[#EEECF8] text-[#4B2E83] flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6" />
        </div>
        <h2 className="mt-4 text-lg font-bold text-[#252238]">
          Verified business account required
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-[#77748A] leading-relaxed">
          To {actionLabel.toLowerCase()}, your pharmaceutical business must hold{' '}
          <strong>Verified</strong> status.
          {activeAccount && (
            <>
              {' '}
              Your current status is{' '}
              <strong className="capitalize">{activeAccount.verificationStatus}</strong>.
            </>
          )}
        </p>

        <div className="mt-6 space-y-2.5">
          {activeAccount ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('profile');
              }}
              className="w-full h-11 rounded-xl bg-[#4B2E83] text-white text-sm font-semibold cursor-pointer"
            >
              Open Verification Status
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('login');
                }}
                className="w-full h-11 rounded-xl bg-[#4B2E83] text-white text-sm font-semibold cursor-pointer"
              >
                Login (Demo OTP)
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('register');
                }}
                className="w-full h-11 rounded-xl bg-[#EEECF8] text-[#4B2E83] text-sm font-semibold cursor-pointer"
              >
                Register Business
              </button>
            </>
          )}
          <button
            type="button"
            onClick={onClose}
            className="w-full h-10 text-xs font-medium text-[#77748A] hover:text-[#252238] cursor-pointer"
          >
            Continue browsing public catalogue
          </button>
        </div>
      </div>
    </div>
  );
}
