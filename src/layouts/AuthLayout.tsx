import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

/**
 * AuthLayout:
 * Standard layout for authentication screens (/login, /register).
 * Adheres strictly to the ParkEase theme, brand assets, and responsive standards.
 * Uses dedicated AuthHeader (with ThemeToggle) and AuthFooter to keep the experience focused.
 */
export const AuthLayout: React.FC = () => {
  return (
    <div className="relative flex min-h-screen flex-col justify-between bg-[#eef3fb]/60 dark:bg-[#050b18]/75 text-foreground">
      {/* Apple Liquid Glass Ambient Mesh Backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="parkease-orb-1 absolute -top-28 left-1/4 h-96 w-96 rounded-full bg-orange-400/26 blur-[120px] dark:bg-orange-500/22" />
        <div className="parkease-orb-2 absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-sky-400/24 blur-[130px] dark:bg-sky-500/20" />
      </div>

      {/* Reusable Auth Header */}
      <Header variant="auth" className="relative z-40" />

      {/* Main Content Card Container */}
      <main className="parkease-liquid-glass relative z-10 flex flex-1 items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="liquid-glass-surface w-full max-w-md rounded-3xl p-6 transition-all sm:p-8">
          <Outlet />
        </div>
      </main>

      {/* Reusable Auth Footer */}
      <Footer variant="auth" className="relative z-10" />
    </div>
  );
};
