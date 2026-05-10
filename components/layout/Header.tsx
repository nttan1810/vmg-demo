'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Header() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Dashboard', href: '/' },
    { label: 'Leads', href: '/leads' },
    { label: 'Customers', href: '/customers' },
    { label: 'Trường', href: '/schools' },
    { label: 'Marketing', href: '/marketing-automation' },
    { label: 'Portal', href: '/portal/scholarships' },
    { label: 'Báo cáo', href: '/reports' },
  ];

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-[#e7edf3] dark:border-gray-800 bg-white dark:bg-[#18232e] px-10 py-3 shadow-sm">
      {/* Left: Logo */}
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-4">
          <div className="size-10 bg-primary/10 dark:bg-primary/20 rounded-lg flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-2xl">school</span>
          </div>
          <h2 className="text-[#0d141b] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">
            CRM Du Học
          </h2>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  isActive
                    ? 'text-primary text-sm font-bold leading-normal relative after:content-[\'\'] after:absolute after:-bottom-[22px] after:left-0 after:w-full after:h-[2px] after:bg-primary'
                    : 'text-[#4c739a] dark:text-slate-400 text-sm font-medium leading-normal hover:text-primary transition-colors'
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Right: Actions & User */}
      <div className="flex items-center gap-4">
        <button className="hidden sm:flex items-center justify-center rounded-lg h-10 px-4 bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 text-[#0d141b] dark:text-white transition-colors">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <div className="h-8 w-px bg-gray-200 dark:bg-gray-700 hidden sm:block"></div>
        <div className="flex items-center gap-3 cursor-pointer group">
          <img
            src="https://ui-avatars.com/api/?name=Admin+User&background=137fec&color=fff&rounded=true"
            alt="Admin User avatar"
            className="rounded-full size-10 ring-2 ring-transparent group-hover:ring-primary/50 transition-all"
          />
          <div className="hidden lg:block">
            <p className="text-sm font-bold text-[#0d141b] dark:text-white">Admin User</p>
            <p className="text-xs text-[#4c739a] dark:text-slate-400">Quản lý</p>
          </div>
          <span className="material-symbols-outlined text-[#4c739a] dark:text-slate-400">expand_more</span>
        </div>
      </div>
    </header>
  );
}
