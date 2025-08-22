import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { formatCurrency } from '@/lib/utils/formatting';

interface RemoveAssociateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  associate: {
    name: string;
    relationship: string;
  } | null;
  refundAmount?: number;
  loading?: boolean;
}

export function RemoveAssociateModal({
                                       isOpen,
                                       onClose,
                                       onConfirm,
                                       associate,
                                       refundAmount = 0,
                                       loading
                                     }: RemoveAssociateModalProps) {
  if (!associate) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Remove Associate Member"
      size="sm"
    >
      <div className="space-y-4">
        <p className="text-gray-700">
          Are you sure you want to remove <strong>{associate.name}</strong> ({associate.relationship})
          from this membership?
        </p>

        {refundAmount > 0 && (
          <Alert variant="info">
            <div>
              <p className="font-medium">Prorated Refund</p>
              <p className="mt-1">
                A refund of <strong>{formatCurrency(refundAmount)}</strong> will be processed
                within 5-7 business days.
              </p>
            </div>
          </Alert>
        )}

        <Alert variant="warning">
          This action cannot be undone. The associate will need to be re-added if you change your mind.
        </Alert>

        <div className="flex justify-end gap-3 pt-4">
          <Button
            variant="secondary"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={onConfirm}
            loading={loading}
          >
            Remove Associate
          </Button>
        </div>
      </div>
    </Modal>
  );
}