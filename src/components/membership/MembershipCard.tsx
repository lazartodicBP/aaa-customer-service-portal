import { cn } from '@/lib/utils/helpers';

interface MembershipCardProps {
  level: 'CLASSIC' | 'PLUS' | 'PREMIER';
  price: number;
  frequency: 'MONTHLY' | 'ANNUAL';
  selected?: boolean;
  onSelect?: () => void;
}

const membershipFeatures = {
  CLASSIC: [
    '24/7 Roadside Assistance',
    '4 Service Calls per Year',
    '5 Miles Towing',
    'Battery Service',
    'Lockout Assistance'
  ],
  PLUS: [
    'All Classic Benefits',
    '100 Miles Towing',
    'Trip Interruption Coverage',
    'Enhanced Battery Service',
    'Emergency Travel Expense'
  ],
  PREMIER: [
    'All Plus Benefits',
    '200 Miles Towing',
    'One Day Free Rental',
    'Home Lockout Service',
    'Identity Theft Monitoring'
  ]
};

export function MembershipCard({ level, price, frequency, selected, onSelect }: MembershipCardProps) {
  const displayPrice = frequency === 'MONTHLY' ? `$${price}/mo` : `$${price}/year`;

  return (
    <div
      onClick={onSelect}
      className={cn(
        'relative p-6 rounded-lg border-2 cursor-pointer transition-all',
        'hover:shadow-lg hover:scale-105',
        selected
          ? 'border-blue-500 bg-blue-50'
          : 'border-gray-200 bg-white hover:border-gray-300'
      )}
    >
      {selected && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            Selected
          </span>
        </div>
      )}

      <div className="text-center mb-4">
        <h3 className="text-xl font-bold text-gray-900">{level}</h3>
        <div className="mt-2">
          <span className="text-3xl font-bold text-blue-600">{displayPrice}</span>
        </div>
      </div>

      <ul className="space-y-2">
        {membershipFeatures[level].map((feature, index) => (
          <li key={index} className="flex items-start gap-2">
            <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-sm text-gray-600">{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}