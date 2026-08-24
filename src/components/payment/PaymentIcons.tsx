import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCcAmex,
  faCcApplePay,
  faCcDiscover,
  faCcMastercard,
  faCcPaypal,
  faCcVisa,
  faGooglePay,
} from '@fortawesome/free-brands-svg-icons';

const paymentMethods = [
  { label: 'Visa', icon: faCcVisa, color: 'text-[#1434CB]' },
  { label: 'Mastercard', icon: faCcMastercard, color: 'text-[#EB001B]' },
  { label: 'American Express', icon: faCcAmex, color: 'text-[#2E77BC]' },
  { label: 'Discover', icon: faCcDiscover, color: 'text-[#F76B1C]' },
  { label: 'PayPal', icon: faCcPaypal, color: 'text-[#003087]' },
  { label: 'Apple Pay', icon: faCcApplePay, color: 'text-[#111111]' },
  { label: 'Google Pay', icon: faGooglePay, color: 'text-[#4285F4]' },
] as const;

type PaymentIconsGroupProps = {
  className?: string;
  tone?: 'light' | 'dark';
};

export function PaymentIconsGroup({ className = '', tone = 'light' }: PaymentIconsGroupProps) {
  const badgeClass = tone === 'dark'
    ? 'border-white/20 bg-white/95 shadow-[0_8px_24px_rgba(0,0,0,0.16)]'
    : 'border-[var(--color-border)] bg-white shadow-sm';

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`} aria-label="Accepted payment methods">
      {paymentMethods.map((method) => (
        <span
          key={method.label}
          aria-label={method.label}
          className={`flex h-8 w-11 items-center justify-center rounded-lg border px-2 transition-transform duration-200 hover:-translate-y-0.5 ${badgeClass}`}
          role="img"
        >
          <FontAwesomeIcon icon={method.icon} className={`h-4 w-auto max-w-7 ${method.color}`} />
        </span>
      ))}
    </div>
  );
}
