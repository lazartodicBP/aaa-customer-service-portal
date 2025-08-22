'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Form, FormSection, FormRow, FormActions } from '@/components/ui/Form';

const associateSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  relationship: z.enum(['SPOUSE', 'CHILD', 'PARENT', 'OTHER']),
  pronouns: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
});

type AssociateFormData = z.infer<typeof associateSchema>;

interface AssociateFormProps {
  onSubmit: (data: AssociateFormData) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
  defaultValues?: Partial<AssociateFormData>;
}

const relationshipOptions = [
  { value: 'SPOUSE', label: 'Spouse' },
  { value: 'CHILD', label: 'Child' },
  { value: 'PARENT', label: 'Parent' },
  { value: 'OTHER', label: 'Other' },
];

const pronounOptions = [
  { value: '', label: 'Select pronouns (optional)' },
  { value: 'he/him', label: 'He/Him' },
  { value: 'she/her', label: 'She/Her' },
  { value: 'they/them', label: 'They/Them' },
  { value: 'other', label: 'Other' },
];

export function AssociateForm({
                                onSubmit,
                                onCancel,
                                loading,
                                defaultValues
                              }: AssociateFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<AssociateFormData>({
    resolver: zodResolver(associateSchema),
    defaultValues
  });

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormSection title="Add Associate Member">
        <FormRow>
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
        </FormRow>

        <FormRow>
          <Select
            label="Relationship"
            options={relationshipOptions}
            {...register('relationship')}
            error={errors.relationship?.message}
            required
          />
          <Select
            label="Pronouns"
            options={pronounOptions}
            {...register('pronouns')}
          />
        </FormRow>

        <FormRow>
          <Input
            label="Email Address"
            type="email"
            {...register('email')}
            error={errors.email?.message}
          />
          <Input
            label="Phone Number"
            type="tel"
            {...register('phone')}
            error={errors.phone?.message}
          />
        </FormRow>
      </FormSection>

      <FormActions>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" loading={loading}>
          Add Associate
        </Button>
      </FormActions>
    </Form>
  );
}