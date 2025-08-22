'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { MembershipCard } from './MembershipCard';
import { useState } from 'react';

const membershipSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number is required'),
  address: z.object({
    street: z.string().min(1, 'Street address is required'),
    city: z.string().min(1, 'City is required'),
    state: z.string().min(2, 'State is required'),
    zipCode: z.string().min(5, 'ZIP code is required'),
  }),
  level: z.enum(['CLASSIC', 'PLUS', 'PREMIER']),
  billingFrequency: z.enum(['MONTHLY', 'ANNUAL']),
  paymentMethod: z.enum(['CARD', 'CHECK', 'AUTOPAY']),
  promoCode: z.string().optional(),
});

type MembershipFormData = z.infer<typeof membershipSchema>;

interface MembershipFormProps {
  onSubmit: (data: MembershipFormData) => Promise<void>;
  loading?: boolean;
  defaultValues?: Partial<MembershipFormData>;
}

const states = [
  { value: 'TX', label: 'Texas' },
  { value: 'CA', label: 'California' },
  { value: 'NY', label: 'New York' },
  { value: 'FL', label: 'Florida' },
  // Add more states
];

export function MembershipForm({ onSubmit, loading, defaultValues }: MembershipFormProps) {
  const [selectedLevel, setSelectedLevel] = useState<string>(defaultValues?.level || 'PLUS');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<MembershipFormData>({
    resolver: zodResolver(membershipSchema),
    defaultValues: {
      ...defaultValues,
      level: selectedLevel as any,
    }
  });

  const billingFrequency = watch('billingFrequency');
  const paymentMethod = watch('paymentMethod');
  const promoCode = watch('promoCode');

  const prices = {
    CLASSIC: { MONTHLY: 6, ANNUAL: 55 },
    PLUS: { MONTHLY: 9, ANNUAL: 89 },
    PREMIER: { MONTHLY: 11, ANNUAL: 115 },
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Customer Information */}
      <Card title="Customer Information">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="First Name"
            {...register('firstName')}
            error={errors.firstName?.message}
            required
          />
          <Input
            label="Last Name"
            {...register('lastName')}
            error={errors.lastName?.message}
            required
          />
          <Input
            label="Email Address"
            type="email"
            {...register('email')}
            error={errors.email?.message}
            required
          />
          <Input
            label="Phone Number"
            type="tel"
            {...register('phone')}
            error={errors.phone?.message}
            required
          />
        </div>
      </Card>

      {/* Address Information */}
      <Card title="Address Information">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <Input
              label="Street Address"
              {...register('address.street')}
              error={errors.address?.street?.message}
              required
            />
          </div>
          <Input
            label="City"
            {...register('address.city')}
            error={errors.address?.city?.message}
            required
          />
          <Select
            label="State"
            options={states}
            {...register('address.state')}
            error={errors.address?.state?.message}
            required
          />
          <Input
            label="ZIP Code"
            {...register('address.zipCode')}
            error={errors.address?.zipCode?.message}
            required
          />
        </div>
      </Card>

      {/* Membership Selection */}
      <Card title="Select Membership Level">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(['CLASSIC', 'PLUS', 'PREMIER'] as const).map((level) => (
            <MembershipCard
              key={level}
              level={level}
              price={prices[level][billingFrequency || 'ANNUAL']}
              frequency={billingFrequency || 'ANNUAL'}
              selected={selectedLevel === level}
              onSelect={() => {
                setSelectedLevel(level);
                setValue('level', level);
              }}
            />
          ))}
        </div>
      </Card>

      {/* Payment Options */}
      <Card title="Payment Options">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Billing Frequency"
            options={[
              { value: 'MONTHLY', label: 'Monthly' },
              { value: 'ANNUAL', label: 'Annual (Save 15%)' },
            ]}
            {...register('billingFrequency')}
            error={errors.billingFrequency?.message}
            required
          />
          <Select
            label="Payment Method"
            options={[
              { value: 'CARD', label: 'Credit/Debit Card' },
              { value: 'CHECK', label: 'Check' },
              { value: 'AUTOPAY', label: 'AutoPay (Required for discount)' },
            ]}
            {...register('paymentMethod')}
            error={errors.paymentMethod?.message}
            required
          />
          <Input
            label="Promo Code"
            {...register('promoCode')}
            placeholder="Enter promo code"
          />
        </div>

        {promoCode === 'SAVE50' && paymentMethod !== 'AUTOPAY' && (
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
            <p className="text-sm text-yellow-800">
              ⚠️ Discount code SAVE50 requires AutoPay enrollment
            </p>
          </div>
        )}
      </Card>

      {/* Submit Button */}
      <div className="flex justify-end gap-4">
        <Button type="button" variant="secondary">
          Cancel
        </Button>
        <Button type="submit" loading={loading}>
          Complete Purchase
        </Button>
      </div>
    </form>
  );
}