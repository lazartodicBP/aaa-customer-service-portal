'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MembershipForm } from '@/components/membership/MembershipForm';
import { OrderSummary } from '@/components/payment/OrderSummary';
import { Alert } from '@/components/ui/Alert';
import { Modal } from '@/components/ui/Modal';
import { useMembership } from '@/hooks/useMembership';

export default function NewSalePage() {
  const router = useRouter();
  const { createMembership, loading, error } = useMembership();
  const [showSuccess, setShowSuccess] = useState(false);
  const [membershipId, setMembershipId] = useState<string>('');

  // Watch form values for order summary
  const [formValues, setFormValues] = useState({
    level: 'PLUS' as const,
    frequency: 'ANNUAL' as const,
    promoCode: 'SAVE50',
    hasAutopay: true
  });

  const handleSubmit = async (data: any) => {
    try {
      const result = await createMembership(data);
      setMembershipId(result.id);
      setShowSuccess(true);
    } catch (err) {
      console.error('Failed to create membership:', err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">New Membership Sale</h1>
        <p className="mt-2 text-gray-600">
          Setting up a new membership for Alex Hovich in Irving, Texas
        </p>
      </div>

      {error && (
        <Alert variant="danger" className="mb-6">
          {error}
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <MembershipForm
            onSubmit={handleSubmit}
            loading={loading}
            defaultValues={{
              firstName: 'Alex',
              lastName: 'Hovich',
              address: {
                city: 'Irving',
                state: 'TX',
                street: '',
                zipCode: ''
              },
              level: 'PLUS',
              billingFrequency: 'ANNUAL',
              paymentMethod: 'AUTOPAY',
              promoCode: 'SAVE50'
            }}
          />
        </div>

        <div>
          <OrderSummary
            level={formValues.level}
            frequency={formValues.frequency}
            promoCode={formValues.promoCode}
            hasAutopay={formValues.hasAutopay}
          />
        </div>
      </div>

      <Modal
        isOpen={showSuccess}
        onClose={() => {
          setShowSuccess(false);
          router.push('/manage');
        }}
        title="Success!"
        size="sm"
      >
        <div className="text-center py-4">
          <div className="mb-4">
            <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Membership Created Successfully!
          </h3>
          <p className="text-gray-600 mb-4">
            Member ID: <strong>{membershipId}</strong>
          </p>
          <p className="text-sm text-gray-500">
            A confirmation email has been sent to the member.
          </p>
        </div>
      </Modal>
    </div>
  );
}