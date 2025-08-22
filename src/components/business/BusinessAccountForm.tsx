'use client';

import { useForm } from 'react-hook-form';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Form, FormSection, FormRow, FormActions } from '@/components/ui/Form';

interface BusinessAccountFormProps {
  onSubmit: (data: any) => Promise<void>;
  loading?: boolean;
}

export function BusinessAccountForm({ onSubmit, loading }: BusinessAccountFormProps) {
  const { register, handleSubmit, formState: { errors }, watch } = useForm();
  const employeeCount = watch('employeeCount');

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <Card title="Company Information">
        <FormRow>
          <Input
            label="Company Name"
            {...register('companyName', { required: 'Company name is required' })}
            error={errors.companyName?.message}
          />
          <Input
            label="Tax ID / EIN"
            {...register('taxId', { required: 'Tax ID is required' })}
            error={errors.taxId?.message}
          />
        </FormRow>

        <FormRow>
          <Input
            label="Contact Person"
            {...register('contactName', { required: 'Contact name is required' })}
            error={errors.contactName?.message}
          />
          <Input
            label="Contact Title"
            {...register('contactTitle')}
            placeholder="HR Manager, Owner, etc."
          />
        </FormRow>

        <FormRow>
          <Input
            label="Contact Email"
            type="email"
            {...register('contactEmail', { required: 'Email is required' })}
            error={errors.contactEmail?.message}
          />
          <Input
            label="Contact Phone"
            type="tel"
            {...register('contactPhone', { required: 'Phone is required' })}
            error={errors.contactPhone?.message}
          />
        </FormRow>

        <Input
          label="Company Address"
          {...register('companyAddress', { required: 'Address is required' })}
          error={errors.companyAddress?.message}
        />

        <FormRow>
          <Input
            label="City"
            {...register('city', { required: 'City is required' })}
            error={errors.city?.message}
          />
          <Select
            label="State"
            options={[
              { value: 'TX', label: 'Texas' },
              { value: 'CA', label: 'California' },
              // Add more states
            ]}
            {...register('state', { required: 'State is required' })}
            error={errors.state?.message}
          />
          <Input
            label="ZIP Code"
            {...register('zipCode', { required: 'ZIP is required' })}
            error={errors.zipCode?.message}
          />
        </FormRow>
      </Card>

      <Card title="Membership Configuration">
        <FormRow>
          <Input
            label="Number of Employees"
            type="number"
            min="1"
            {...register('employeeCount', {
              required: 'Employee count is required',
              min: { value: 1, message: 'Minimum 1 employee' }
            })}
            error={errors.employeeCount?.message}
          />
          <Select
            label="Default Membership Level"
            options={[
              { value: 'CLASSIC', label: 'Classic' },
              { value: 'PLUS', label: 'Plus' },
              { value: 'PREMIER', label: 'Premier' },
            ]}
            {...register('defaultLevel', { required: 'Level is required' })}
            error={errors.defaultLevel?.message}
          />
        </FormRow>

        <FormRow>
          <Select
            label="Billing Frequency"
            options={[
              { value: 'ANNUAL', label: 'Annual' },
              { value: 'MONTHLY', label: 'Monthly' },
            ]}
            {...register('billingFrequency', { required: 'Frequency is required' })}
            error={errors.billingFrequency?.message}
          />
          <Select
            label="Payment Responsibility"
            options={[
              { value: 'COMPANY_FULL', label: 'Company Pays All' },
              { value: 'COMPANY_PRIMARY', label: 'Company Pays Primary Only' },
              { value: 'SPLIT', label: 'Custom Split' },
            ]}
            {...register('paymentResponsibility')}
          />
        </FormRow>

        {employeeCount && (
          <div className="mt-4 p-4 bg-gray-50 rounded-md">
            <h4 className="font-medium text-gray-900 mb-2">Estimated Pricing</h4>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Base membership × {employeeCount} employees:</span>
                <span className="font-medium">${(89 * parseInt(employeeCount)).toFixed(2)}/year</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>Volume discount (10%):</span>
                <span>-${(89 * parseInt(employeeCount) * 0.1).toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold pt-2 border-t">
                <span>Total Annual Cost:</span>
                <span>${(89 * parseInt(employeeCount) * 0.9).toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </Card>

      <FormActions>
        <Button type="button" variant="secondary">
          Save Draft
        </Button>
        <Button type="submit" loading={loading}>
          Create Business Account
        </Button>
      </FormActions>
    </Form>
  );
}