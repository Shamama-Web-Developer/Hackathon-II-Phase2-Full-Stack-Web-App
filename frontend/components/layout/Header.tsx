"use client";

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { UserMenu } from '@/components/ui/UserMenu';
import { cn } from '@/lib/utils';
import { Layout, CheckCircle2 } from 'lucide-react';

export default function Header() {
  const pathname = usePathname();
  const isAuthPage = pathname?.startsWith('/auth');

  // Hide header on auth pages for a cleaner focus on the forms
  if (isAuthPage) return null;

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full',
        'border-b border-gradient',
        'transition-all duration-200',
        'bg-theme-dark text-theme-gold',
        'bg-gradient-radial-colorful'
      )}
    >
      <div className="section-horizontal py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-3 transition-all duration-200 hover:opacity-80">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-vibrant-purple to-vibrant-pink text-theme-dark shadow-sm pulse-vibrant">
                <CheckCircle2 className="w-5 h-5 text-theme-dark" strokeWidth={3} />
              </div>
              <h1 className="text-xl font-bold text-gradient-rainbow leading-none">
                Task-<span className="text-theme-gold">Agent</span>-Pro
              </h1>
            </Link>

            {/* Main Nav */}
            <nav className="hidden md:flex items-center gap-1">
              <Link
                href="/"
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-md transition-colors",
                  pathname === '/' ? "bg-gradient-to-r from-vibrant-purple/20 to-vibrant-pink/20 text-vibrant-purple" : "text-theme-gold/70 hover:text-vibrant-purple hover:bg-vibrant-purple/10"
                )}
              >
                Home
              </Link>
              <Link
                href="/dashboard"
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-md transition-colors",
                  pathname === '/dashboard' ? "bg-gradient-to-r from-vibrant-blue/20 to-vibrant-teal/20 text-vibrant-blue" : "text-theme-gold/70 hover:text-vibrant-blue hover:bg-vibrant-blue/10"
                )}
              >
                Dashboard
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle position="header" />
            <UserMenu />

            {!pathname?.includes('/dashboard') && (
              <Link href="/dashboard" className="hidden sm:block">
                <button className="px-4 py-2 bg-gradient-to-r from-vibrant-orange to-vibrant-pink text-theme-dark text-sm font-medium rounded-md hover:opacity-90 transition-opacity ml-2 neon-colorful">
                  Open Dashboard
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
