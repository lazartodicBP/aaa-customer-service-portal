import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { calculateProration } from '@/lib/utils/calculations';
import { formatCurrency, formatDate } from '@/lib/utils/formatting';

interface RefundCalculatorProps {
  expirationDate: Date;
  annualCost: number;
  onCalculate?: (amount: number) => void;
}

export function RefundCalculator({
  expirationDate,
  annualCost,
  onCalculate
}: RefundCalculatorProps) {
  const [refundAmount, setRefundAmount] = useState(0);
  const [daysRemaining, setDaysRemaining] = useState(0);

  useEffect(() => {
    const now = new Date();
    const msRemaining = expirationDate.getTime() - now.getTime();
    const days = Math.max(0, Math.floor(msRemaining / (1000 * 60 * 60 * 24)));
    setDaysRemaining(days);

    const amount = calculateProration(expirationDate, annualCost);
    setRefundAmount(amount);
    onCalculate?.(amount);
  }, [expirationDate, annualCost, onCalculate]);

  return (
    <Card title="Refund Calculation" className="bg-blue-50 border-blue-200">
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Annual Cost:</span>
          <span className="font-medium">{formatCurrency(annualCost)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Expiration Date:</span>
          <span className="font-medium">{formatDate(expirationDate)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Days Remaining:</span>
          <span className="font-medium">{daysRemaining} days</span>
        </div>
        <div className="pt-3 border-t border-blue-200">
          <div className="flex justify-between">
            <span className="font-semibold text-blue-900">Refund Amount:</span>
            <span className="font-bold text-xl text-blue-900">
              {formatCurrency(refundAmount)}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}