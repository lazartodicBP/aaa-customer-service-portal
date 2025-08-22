'use client';

import { useState } from 'react';
import { MembershipCard } from './MembershipCard';
import { cn } from '@/lib/utils/helpers';

interface MembershipSelectorProps {
  value?: 'CLASSIC' | 'PLUS' | 'PREMIER';
  onChange?: (level: 'CLASSIC' | 'PLUS' | 'PREMIER') => void;
  frequency?: 'MONTHLY' | 'ANNUAL';
  className?: string;
}

const membershipPrices = {
  CLASSIC: { MONTHLY: 6, ANNUAL: 55 },
  PLUS: { MONTHLY: 9, ANNUAL: 89 },
  PREMIER: { MONTHLY: 11, ANNUAL: 115 }
};

export function MembershipSelector({
                                     value = 'PLUS',
                                     onChange,
                                     frequency = 'ANNUAL',
                                     className
                                   }: MembershipSelectorProps) {
  const [selected, setSelected] = useState(value);

  const handleSelect = (level: 'CLASSIC' | 'PLUS' | 'PREMIER') => {
    setSelected(level);
    onChange?.(level);
  };

  return (
    <div className={cn('grid grid-cols-1 md:grid-cols-3 gap-4', className)}>
      {(['CLASSIC', 'PLUS', 'PREMIER'] as const).map((level) => (
        <MembershipCard
          key={level}
          level={level}
          price={membershipPrices[level][frequency]}
          frequency={frequency}
          selected={selected === level}
          onSelect={() => handleSelect(level)}
        />
      ))}
    </div>
  );
}