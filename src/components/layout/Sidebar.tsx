'use client';

import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils/helpers';

const menuItems = [
  { label: 'New Membership', href: '/new-sale', icon: '📝' },
  { label: 'Manage Members', href: '/manage', icon: '👥' },
  { label: 'Reinstate', href: '/reinstate', icon: '🔄' },
  { label: 'Transfer', href: '/transfer', icon: '📍' },
  { label: 'Business Accounts', href: '/business', icon: '🏢' },
  { label: 'Campaigns', href: '/campaigns', icon: '📊' },
  { label: 'Pricing', href: '/pricing', icon: '💰' },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <aside className="w-64 bg-white rounded-lg shadow-sm">
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
          Quick Actions
        </h3>
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.href}
              onClick={() => router.push(item.href)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                pathname === item.href
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-50'
              )}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
}