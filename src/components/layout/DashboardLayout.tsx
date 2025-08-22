'use client';

import { ReactNode } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { Navigation } from './Navigation';

interface DashboardLayoutProps {
  children: ReactNode;
  showSidebar?: boolean;
  showNavigation?: boolean;
}

export function DashboardLayout({
                                  children,
                                  showSidebar = true,
                                  showNavigation = true
                                }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      {showNavigation && <Navigation />}

      <div className="flex">
        {showSidebar && (
          <aside className="hidden lg:block w-64 p-4">
            <Sidebar />
          </aside>
        )}

        <main className="flex-1 p-4 lg:p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}