import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';

interface Associate {
  id: string;
  name: string;
  relationship: string;
  pronouns?: string;
  status: 'ACTIVE' | 'REMOVED';
}

interface AssociatesListProps {
  associates: Associate[];
  onRemove: (associateId: string) => Promise<void>;
  onAdd?: () => void;
}

export function AssociatesList({ associates, onRemove, onAdd }: AssociatesListProps) {
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedAssociate, setSelectedAssociate] = useState<Associate | null>(null);

  const handleRemove = async () => {
    if (selectedAssociate) {
      setRemovingId(selectedAssociate.id);
      try {
        await onRemove(selectedAssociate.id);
        setShowConfirm(false);
      } finally {
        setRemovingId(null);
      }
    }
  };

  return (
    <>
      <Card
        title="Associates on Account"
        actions={
          <Button size="sm" onClick={onAdd}>
            Add Associate
          </Button>
        }
      >
        {associates.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No associates on this account</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
              <tr className="border-b">
                <th className="text-left py-2 px-3 text-sm font-medium text-gray-700">Name</th>
                <th className="text-left py-2 px-3 text-sm font-medium text-gray-700">Relationship</th>
                <th className="text-left py-2 px-3 text-sm font-medium text-gray-700">Status</th>
                <th className="text-right py-2 px-3 text-sm font-medium text-gray-700">Actions</th>
              </tr>
              </thead>
              <tbody>
              {associates.map((associate) => (
                <tr key={associate.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-3">
                    <div>
                      <div className="font-medium">{associate.name}</div>
                      {associate.pronouns && (
                        <div className="text-sm text-gray-500">({associate.pronouns})</div>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-3 text-gray-600">{associate.relationship}</td>
                  <td className="py-3 px-3">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        associate.status === 'ACTIVE'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {associate.status}
                      </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    {associate.status === 'ACTIVE' && (
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => {
                          setSelectedAssociate(associate);
                          setShowConfirm(true);
                        }}
                        loading={removingId === associate.id}
                      >
                        Remove
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        title="Remove Associate"
        size="sm"
      >
        <p className="mb-4">
          Are you sure you want to remove <strong>{selectedAssociate?.name}</strong> from the membership?
        </p>
        <p className="text-sm text-gray-600 mb-6">
          A prorated refund will be calculated and processed within 5-7 business days.
        </p>
        <div className="flex justify-end gap-3">
          <Button
            variant="secondary"
            onClick={() => setShowConfirm(false)}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={handleRemove}
            loading={removingId !== null}
          >
            Remove Associate
          </Button>
        </div>
      </Modal>
    </>
  );
}