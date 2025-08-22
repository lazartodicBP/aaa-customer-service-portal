'use client';

import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils/helpers';

const navItems = [
  { label: 'New Sale', href: '/new-sale' },
  { label: 'Manage', href: '/manage' },
  { label: 'Reinstate', href: '/reinstate' },
  { label: 'Transfer', href: '/transfer' },
  { label: 'Business', href: '/business' },
  { label: 'Campaigns', href: '/campaigns' },
  { label: 'Pricing', href: '/pricing' },
];

export function Navigation() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-8">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => router.push(item.href)}
              className={cn(
                'py-4 px-1 border-b-2 font-medium text-sm transition-colors',
                pathname === item.href
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}