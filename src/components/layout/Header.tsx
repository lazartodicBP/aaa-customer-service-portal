'use client';

import { useRouter } from 'next/navigation';

export function Header() {
  const router = useRouter();

  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <div className="bg-white rounded px-3 py-1.5">
              <span className="text-blue-900 font-bold text-2xl tracking-tight">AAA</span>
            </div>
            <div className="ml-4">
              <h1 className="text-white text-xl font-semibold">Membership Portal</h1>
              <p className="text-blue-100 text-sm">Agent Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-white text-sm">Welcome, Agent</span>
            <button
              onClick={() => router.push('/logout')}
              className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}