'use client';

import { useForm } from 'react-hook-form';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Form, FormSection, FormRow } from '@/components/ui/Form';
import {Alert} from "@/components/ui/Alert";

interface PaymentFormProps {
  onSubmit: (data: any) => Promise<void>;
  amount: number;
  loading?: boolean;
}

export function PaymentForm({ onSubmit, amount, loading }: PaymentFormProps) {
  const { register, handleSubmit, formState: { errors }, watch } = useForm();
  const paymentMethod = watch('paymentMethod');

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormSection title="Payment Information">
        <Select
          label="Payment Method"
          options={[
            { value: 'CARD', label: 'Credit/Debit Card' },
            { value: 'CHECK', label: 'Check' },
            { value: 'AUTOPAY', label: 'AutoPay (Bank Account)' },
          ]}
          {...register('paymentMethod', { required: 'Payment method is required' })}
          error={errors.paymentMethod?.message}
        />

        {paymentMethod === 'CARD' && (
          <>
            <Input
              label="Card Number"
              placeholder="1234 5678 9012 3456"
              {...register('cardNumber', {
                required: 'Card number is required',
                pattern: {
                  value: /^[0-9\s]{13,19}$/,
                  message: 'Invalid card number'
                }
              })}
              error={errors.cardNumber?.message}
            />
            <FormRow>
              <Input
                label="Expiry Date"
                placeholder="MM/YY"
                {...register('expiryDate', {
                  required: 'Expiry date is required',
                  pattern: {
                    value: /^(0[1-9]|1[0-2])\/\d{2}$/,
                    message: 'Format: MM/YY'
                  }
                })}
                error={errors.expiryDate?.message}
              />
              <Input
                label="CVV"
                placeholder="123"
                maxLength={4}
                {...register('cvv', {
                  required: 'CVV is required',
                  pattern: {
                    value: /^[0-9]{3,4}$/,
                    message: 'Invalid CVV'
                  }
                })}
                error={errors.cvv?.message}
              />
            </FormRow>
          </>
        )}

        {paymentMethod === 'AUTOPAY' && (
          <>
            <Input
              label="Bank Name"
              {...register('bankName', { required: 'Bank name is required' })}
              error={errors.bankName?.message}
            />
            <FormRow>
              <Input
                label="Routing Number"
                placeholder="123456789"
                {...register('routingNumber', {
                  required: 'Routing number is required',
                  pattern: {
                    value: /^[0-9]{9}$/,
                    message: 'Must be 9 digits'
                  }
                })}
                error={errors.routingNumber?.message}
              />
              <Input
                label="Account Number"
                {...register('accountNumber', { required: 'Account number is required' })}
                error={errors.accountNumber?.message}
              />
            </FormRow>
          </>
        )}

        {paymentMethod === 'CHECK' && (
          <Alert variant="info">
            Please make check payable to "AAA" for ${amount.toFixed(2)} and mail to:
            <address className="mt-2 not-italic">
              AAA Payment Processing<br />
              PO Box 12345<br />
              Dallas, TX 75001
            </address>
          </Alert>
        )}
      </FormSection>

      <FormSection title="Billing Address">
        <Input
          label="Name on Account"
          {...register('billingName', { required: 'Name is required' })}
          error={errors.billingName?.message}
        />
        <Input
          label="Billing Address"
          {...register('billingAddress', { required: 'Address is required' })}
          error={errors.billingAddress?.message}
        />
        <FormRow>
          <Input
            label="City"
            {...register('billingCity', { required: 'City is required' })}
            error={errors.billingCity?.message}
          />
          <Input
            label="State"
            {...register('billingState', { required: 'State is required' })}
            error={errors.billingState?.message}
          />
          <Input
            label="ZIP Code"
            {...register('billingZip', { required: 'ZIP code is required' })}
            error={errors.billingZip?.message}
          />
        </FormRow>
      </FormSection>

      <div className="flex justify-end gap-3">
        <Button type="submit" loading={loading}>
          Process Payment (${amount.toFixed(2)})
        </Button>
      </div>
    </Form>
  );
}