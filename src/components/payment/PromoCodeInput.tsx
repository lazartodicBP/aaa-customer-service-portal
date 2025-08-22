import { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import {formatCurrency} from "@/lib/utils/formatting";

interface PromoCodeInputProps {
  onApply: (code: string) => Promise<{ valid: boolean; discount?: number; message?: string }>;
  currentCode?: string;
  onRemove?: () => void;
}

export function PromoCodeInput({ onApply, currentCode, onRemove }: PromoCodeInputProps) {
  const [code, setCode] = useState(currentCode || '');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ valid: boolean; discount?: number; message?: string } | null>(null);

  const handleApply = async () => {
    if (!code.trim()) return;

    setLoading(true);
    try {
      const response = await onApply(code.toUpperCase());
      setResult(response);
      if (!response.valid) {
        setCode('');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Input
          placeholder="Enter promo code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleApply()}
          disabled={!!currentCode}
        />
        {currentCode ? (
          <Button variant="secondary" onClick={onRemove}>
            Remove
          </Button>
        ) : (
          <Button onClick={handleApply} loading={loading}>
            Apply
          </Button>
        )}
      </div>

      {result && (
        <Alert variant={result.valid ? 'success' : 'danger'}>
          {result.message || (result.valid
              ? `Promo code applied! You saved ${formatCurrency(result.discount || 0)}`
              : 'Invalid promo code'
          )}
        </Alert>
      )}

      {currentCode && (
        <Alert variant="success">
          Promo code <strong>{currentCode}</strong> applied
        </Alert>
      )}
    </div>
  );
}