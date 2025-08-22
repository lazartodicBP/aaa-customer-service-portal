import { Card } from '@/components/ui/Card';
import { calculateMembershipPrice } from '@/lib/utils/calculations';

interface OrderSummaryProps {
  level: 'CLASSIC' | 'PLUS' | 'PREMIER';
  frequency: 'MONTHLY' | 'ANNUAL';
  promoCode?: string;
  hasAutopay?: boolean;
}

export function OrderSummary({ level, frequency, promoCode, hasAutopay }: OrderSummaryProps) {
  const pricing = calculateMembershipPrice(level, frequency, promoCode, hasAutopay);

  return (
    <Card title="Order Summary" className="sticky top-4">
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-gray-600">{level} Membership</span>
          <span className="font-medium">${pricing.basePrice.toFixed(2)}</span>
        </div>

        {frequency === 'ANNUAL' && pricing.savings > 0 && (
          <div className="flex justify-between text-green-600">
            <span className="text-sm">Annual Savings</span>
            <span className="text-sm">-${pricing.savings.toFixed(2)}</span>
          </div>
        )}

        {pricing.discount > 0 && (
          <div className="flex justify-between text-green-600">
            <span className="text-sm">Promo: {promoCode}</span>
            <span className="text-sm">-${pricing.discount.toFixed(2)}</span>
          </div>
        )}

        <div className="pt-3 border-t border-gray-200">
          <div className="flex justify-between">
            <span className="font-semibold text-lg">Total Due</span>
            <span className="font-bold text-2xl text-blue-600">
              ${pricing.total.toFixed(2)}
            </span>
          </div>
          {frequency === 'MONTHLY' && (
            <p className="text-xs text-gray-500 mt-1">Billed monthly</p>
          )}
        </div>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-md">
        <h4 className="font-medium text-blue-900 mb-2">Benefits Include:</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Immediate roadside assistance</li>
          <li>• Coverage starts today</li>
          <li>• Cancel anytime</li>
        </ul>
      </div>
    </Card>
  );
}