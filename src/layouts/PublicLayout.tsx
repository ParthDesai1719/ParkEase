import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

/**
 * PublicLayout:
 * Standard layout for public website pages (/about, /contact, /pricing, /faqs, /terms, /privacy).
 * Provides the sticky Public Header and multi-column responsive Public Footer.
 */
export const PublicLayout: React.FC = () => {
  return (
    <div className="relative flex min-h-screen flex-col justify-between bg-[#eef3fb]/60 dark:bg-[#050b18]/75 text-foreground">
      {/* Apple Liquid Glass Ambient Mesh Backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="parkease-orb-1 absolute -top-32 left-1/5 h-[30rem] w-[30rem] rounded-full bg-orange-400/26 blur-[120px] dark:bg-orange-500/22" />
        <div className="parkease-orb-2 absolute top-1/3 -right-24 h-[32rem] w-[32rem] rounded-full bg-sky-400/24 blur-[130px] dark:bg-sky-500/20" />
        <div className="parkease-orb-3 absolute -bottom-28 left-1/3 h-[28rem] w-[28rem] rounded-full bg-indigo-400/20 blur-[120px] dark:bg-indigo-500/22" />
      </div>

      <Header variant="public" className="relative z-40" />
      <main className="parkease-liquid-glass relative z-10 flex-1">
        <Outlet />
      </main>
      <Footer variant="public" className="relative z-10" />
    </div>
  );
};
