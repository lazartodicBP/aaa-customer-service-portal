import { Table } from '@/components/ui/Table';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils/formatting';

interface Campaign {
  id: string;
  name: string;
  market: string;
  channel: string;
  promoCode: string;
  startDate: Date;
  endDate: Date;
  status: 'ACTIVE' | 'SCHEDULED' | 'EXPIRED' | 'DRAFT';
  usageCount: number;
}

interface CampaignListProps {
  campaigns: Campaign[];
  onEdit?: (id: string) => void;
  onDuplicate?: (id: string) => void;
  onDeactivate?: (id: string) => void;
  onViewStats?: (id: string) => void;
}

export function CampaignList({
                               campaigns,
                               onEdit,
                               onDuplicate,
                               onDeactivate,
                               onViewStats
                             }: CampaignListProps) {
  const statusColors = {
    ACTIVE: 'bg-green-100 text-green-800',
    SCHEDULED: 'bg-blue-100 text-blue-800',
    EXPIRED: 'bg-gray-100 text-gray-800',
    DRAFT: 'bg-yellow-100 text-yellow-800'
  };

  const columns = [
    {
      key: 'name',
      header: 'Campaign Name',
      accessor: 'name' as keyof Campaign,
    },
    {
      key: 'promoCode',
      header: 'Promo Code',
      accessor: (campaign: Campaign) => (
        <code className="px-2 py-1 bg-gray-100 rounded text-sm font-mono">
          {campaign.promoCode}
        </code>
      ),
    },
    {
      key: 'market',
      header: 'Market',
      accessor: 'market' as keyof Campaign,
    },
    {
      key: 'channel',
      header: 'Channel',
      accessor: 'channel' as keyof Campaign,
    },
    {
      key: 'dates',
      header: 'Duration',
      accessor: (campaign: Campaign) => (
        <div className="text-sm">
          {formatDate(campaign.startDate)} - {formatDate(campaign.endDate)}
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      accessor: (campaign: Campaign) => (
        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
          statusColors[campaign.status]
        }`}>
          {campaign.status}
        </span>
      ),
    },
    {
      key: 'usage',
      header: 'Usage',
      accessor: (campaign: Campaign) => (
        <span className="font-medium">{campaign.usageCount.toLocaleString()}</span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right' as const,
      accessor: (campaign: Campaign) => (
        <div className="flex justify-end gap-1">
          <Button size="sm" variant="secondary" onClick={() => onViewStats?.(campaign.id)}>
            Stats
          </Button>
          <Button size="sm" variant="secondary" onClick={() => onEdit?.(campaign.id)}>
            Edit
          </Button>
          <Button size="sm" variant="secondary" onClick={() => onDuplicate?.(campaign.id)}>
            Duplicate
          </Button>
          {campaign.status === 'ACTIVE' && (
            <Button size="sm" variant="danger" onClick={() => onDeactivate?.(campaign.id)}>
              Deactivate
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <Card title="Active Campaigns">
      <Table
        data={campaigns}
        columns={columns}
        emptyMessage="No campaigns found"
      />
    </Card>
  );
}