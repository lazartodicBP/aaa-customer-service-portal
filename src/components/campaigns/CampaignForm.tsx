'use client';

import { useForm } from 'react-hook-form';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Form, FormSection, FormRow, FormActions } from '@/components/ui/Form';

interface CampaignFormProps {
  onSubmit: (data: any) => Promise<void>;
  loading?: boolean;
}

export function CampaignForm({ onSubmit, loading }: CampaignFormProps) {
  const { register, handleSubmit, formState: { errors } } = useForm();

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <Card title="Campaign Details">
        <Input
          label="Campaign Name"
          {...register('name', { required: 'Campaign name is required' })}
          error={errors.name?.message}
          placeholder="e.g., PA Family Bundle Promo"
        />

        <FormRow>
          <Select
            label="Market"
            options={[
              { value: 'PA', label: 'Pennsylvania' },
              { value: 'NM', label: 'New Mexico' },
              { value: 'TX', label: 'Texas' },
              { value: 'ALL', label: 'All Markets' },
            ]}
            {...register('market', { required: 'Market is required' })}
            error={errors.market?.message}
          />
          <Select
            label="Channel"
            options={[
              { value: 'ONLINE', label: 'Online Only' },
              { value: 'BRANCH', label: 'Branch Only' },
              { value: 'PHONE', label: 'Phone Only' },
              { value: 'ALL', label: 'All Channels' },
            ]}
            {...register('channel', { required: 'Channel is required' })}
            error={errors.channel?.message}
          />
        </FormRow>

        <FormRow>
          <Input
            label="Start Date"
            type="date"
            {...register('startDate', { required: 'Start date is required' })}
            error={errors.startDate?.message}
          />
          <Input
            label="End Date"
            type="date"
            {...register('endDate', { required: 'End date is required' })}
            error={errors.endDate?.message}
          />
        </FormRow>

        <Input
          label="Promo Code"
          {...register('promoCode', { required: 'Promo code is required' })}
          error={errors.promoCode?.message}
          placeholder="e.g., SAVE50"
        />
      </Card>

      <Card title="Promotion Configuration">
        <div className="space-y-3">
          <label className="flex items-center gap-2">
            <input type="checkbox" {...register('firstYearDiscount')} />
            <span>First Year Discount</span>
          </label>
          <div className="ml-6">
            <Input
              label="Discount Percentage"
              type="number"
              min="0"
              max="100"
              {...register('firstYearDiscountPercent')}
              placeholder="50"
            />
          </div>

          <label className="flex items-center gap-2">
            <input type="checkbox" {...register('secondYearDiscount')} />
            <span>Second Year Discount</span>
          </label>
          <div className="ml-6">
            <Input
              label="Discount Percentage"
              type="number"
              min="0"
              max="100"
              {...register('secondYearDiscountPercent')}
              placeholder="25"
            />
          </div>

          <label className="flex items-center gap-2">
            <input type="checkbox" {...register('giftCard')} />
            <span>Include Gift Card</span>
          </label>
          <div className="ml-6">
            <Input
              label="Gift Card Amount"
              type="number"
              min="0"
              {...register('giftCardAmount')}
              placeholder="25"
            />
          </div>

          <label className="flex items-center gap-2">
            <input type="checkbox" {...register('waiveInitiation')} />
            <span>Waive Initiation Fee</span>
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" {...register('requiresAutopay')} />
            <span>Requires AutoPay Enrollment</span>
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" {...register('requiresAssociate')} />
            <span>Requires Adult + Dependent Associate at Full Price</span>
          </label>
        </div>
      </Card>

      <FormActions>
        <Button type="button" variant="secondary">
          Save as Draft
        </Button>
        <Button type="submit" loading={loading}>
          Activate Campaign
        </Button>
      </FormActions>
    </Form>
  );
}