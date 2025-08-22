import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils/formatting';
import {cn} from "@/lib/utils/helpers";

interface MemberDetailsProps {
  member: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    membershipLevel: string;
    status: string;
    startDate: Date;
    expirationDate: Date;
    address: {
      street: string;
      city: string;
      state: string;
      zipCode: string;
    };
  };
  onEdit?: () => void;
  onRenew?: () => void;
}

export function MemberDetails({ member, onEdit, onRenew }: MemberDetailsProps) {
  const statusColors = {
    ACTIVE: 'bg-green-100 text-green-800',
    LAPSED: 'bg-red-100 text-red-800',
    PENDING: 'bg-yellow-100 text-yellow-800'
  };

  return (
    <Card
      title="Member Information"
      actions={
        <div className="flex gap-2">
          {onEdit && (
            <Button size="sm" variant="secondary" onClick={onEdit}>
              Edit
            </Button>
          )}
          {onRenew && member.status !== 'ACTIVE' && (
            <Button size="sm" onClick={onRenew}>
              Renew
            </Button>
          )}
        </div>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Personal Information</h4>
          <dl className="space-y-2">
            <div>
              <dt className="text-sm text-gray-500">Name</dt>
              <dd className="text-sm font-medium">{member.firstName} {member.lastName}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Email</dt>
              <dd className="text-sm font-medium">{member.email}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Phone</dt>
              <dd className="text-sm font-medium">{member.phone}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Member ID</dt>
              <dd className="text-sm font-medium">{member.id}</dd>
            </div>
          </dl>
        </div>

        <div>
          <h4 className="font-medium text-gray-900 mb-3">Membership Details</h4>
          <dl className="space-y-2">
            <div>
              <dt className="text-sm text-gray-500">Level</dt>
              <dd className="text-sm font-medium">{member.membershipLevel}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Status</dt>
              <dd>
                <span className={cn(
                  'inline-flex px-2 py-1 text-xs font-medium rounded-full',
                  statusColors[member.status as keyof typeof statusColors]
                )}>
                  {member.status}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Start Date</dt>
              <dd className="text-sm font-medium">{formatDate(member.startDate)}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Expiration Date</dt>
              <dd className="text-sm font-medium">{formatDate(member.expirationDate)}</dd>
            </div>
          </dl>
        </div>

        <div className="md:col-span-2">
          <h4 className="font-medium text-gray-900 mb-3">Address</h4>
          <address className="text-sm not-italic">
            {member.address.street}<br />
            {member.address.city}, {member.address.state} {member.address.zipCode}
          </address>
        </div>
      </div>
    </Card>
  );
}