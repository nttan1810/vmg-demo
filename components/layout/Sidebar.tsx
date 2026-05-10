'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface MenuItem {
  icon: string;
  label: string;
  href: string;
  badge?: number;
}

const menuItems: MenuItem[] = [
  { icon: 'dashboard', label: 'Dashboard', href: '/' },
  { icon: 'groups', label: 'Quản lý Leads', href: '/leads' },
  { icon: 'campaign', label: 'Marketing Automation', href: '/marketing-automation' },
  { icon: 'school', label: 'Học bổng', href: '/portal/scholarships' },
  { icon: 'work', label: 'XKLĐ Orders', href: '/portal/labor-export-orders' },
  { icon: 'task', label: 'Tasks', href: '/tasks' },
  { icon: 'calendar_today', label: 'Calendar', href: '/calendar' },
  { icon: 'analytics', label: 'Reports', href: '/reports' },
];

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <aside
      className={`sticky top-16 h-[calc(100vh-4rem)] bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div className="flex flex-col h-full">
        {/* Toggle Button */}
        <div className="p-2 border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="w-full p-2 hover:bg-gray-50 dark:hover:bg-gray-800er rounded-lg flex items-center justify-center"
            aria-label="Toggle sidebar"
          >
            <span className="material-symbols-outlined">
              {isCollapsed ? 'chevron_right' : 'chevron_left'}
            </span>
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 overflow-y-auto p-2 space-y-1">
          {menuItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  active
                    ? 'bg-primary text-white'
                    : 'text-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800er hover:text-gray-900'
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <span className="material-symbols-outlined text-xl">
                  {item.icon}
                </span>
                {!isCollapsed && (
                  <>
                    <span className="flex-1 text-sm font-medium">
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="px-2 py-0.5 text-xs font-semibold bg-danger text-white rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User Profile (Bottom) */}
        {!isCollapsed && (
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">AN</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">An Nguyen</p>
                <p className="text-xs text-gray-600 truncate">
                  admin@vmg.com
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
