import React, { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  PlusCircle,
  Shield,
  ShieldCheck,
  Users,
  Layers,
  Grid3X3,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Search,
  CalendarCheck,
  User as UserIcon,
  QrCode,
  UserPlus,
  FileText,
  AlertTriangle,
  Bell,
  Settings,
  UserCheck,
  Car,
  CreditCard,
  Mail,
  MessageSquareQuote,
  TrendingUp,
  Heart,
  Navigation,
  ShieldAlert,
  Headphones,
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/stores/authStore';
import { getRoleCode } from '@/components/auth/ProtectedRoute';
import { playPendingGreetingIfAny } from '@/utils/voiceGreeting';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string | number | undefined;
  exact?: boolean;
}

export const DashboardLayout: React.FC = () => {
  const location = useLocation();
  const { user } = useAuthStore();
  const roleCode = getRoleCode(user);

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const isCustomer = roleCode === 'CUSTOMER';
  const isOwner = roleCode === 'OWNER' || roleCode === 'PARKING_OWNER';
  const isAdmin = roleCode === 'ADMIN';
  const isSecurity = roleCode === 'SECURITY_STAFF' || roleCode === 'SECURITY';
  const isLayoutDesigner = location.pathname.includes('/layout');

  React.useEffect(() => {
    if (isLayoutDesigner) {
      setIsCollapsed(true);
    }
  }, [isLayoutDesigner]);

  // Trigger brand personalized voice greeting for any role upon dashboard landing
  React.useEffect(() => {
    playPendingGreetingIfAny();
  }, []);

  // Navigation Items by Role (Notifications kept exclusively in Header)
  const customerNavItems: NavItem[] = [
    {
      label: 'Dashboard',
      href: '/customer/dashboard',
      icon: LayoutDashboard,
      exact: true,
    },
    {
      label: 'Find Parking',
      href: '/customer/search',
      icon: Search,
      exact: true,
    },
    {
      label: 'My Bookings',
      href: '/customer/bookings',
      icon: CalendarCheck,
    },
    {
      label: 'Saved Parking',
      href: '/customer/favourites',
      icon: Heart,
      exact: true,
    },
    {
      label: 'Reviews & Ratings',
      href: '/customer/reviews',
      icon: MessageSquareQuote,
      exact: true,
    },
    {
      label: 'Helpline & Support',
      href: '/customer/helpline',
      icon: Headphones,
      exact: true,
    },
    {
      label: 'Profile & Vehicles',
      href: '/customer/profile',
      icon: UserIcon,
      exact: true,
    },
  ];

  const ownerNavItems: NavItem[] = [
    {
      label: 'Dashboard Overview',
      href: '/owner/dashboard',
      icon: LayoutDashboard,
      exact: true,
    },
    {
      label: 'Parking Lots',
      href: '/owner/parking-lots',
      icon: Building2,
    },
    {
      label: 'Slot Management',
      href: '/owner/slots',
      icon: Grid3X3,
    },
    {
      label: 'Live Vehicle Locator',
      href: '/owner/live-vehicles',
      icon: Navigation,
    },
    {
      label: 'Vehicle Management',
      href: '/owner/vehicles',
      icon: Car,
    },
    {
      label: 'Booking Management',
      href: '/owner/bookings',
      icon: CalendarCheck,
    },
    {
      label: 'Revenue',
      href: '/owner/revenue',
      icon: CreditCard,
    },
    {
      label: 'Reviews',
      href: '/owner/reviews',
      icon: MessageSquareQuote,
    },
    {
      label: 'Incident Reports',
      href: '/owner/incidents',
      icon: ShieldAlert,
    },
    {
      label: 'Email Center',
      href: '/owner/email-center',
      icon: Mail,
    },
    {
      label: 'Staff Management',
      href: '/owner/staff',
      icon: Users,
    },
    {
      label: 'Submit New Facility',
      href: '/owner/parking/submissions/new',
      icon: PlusCircle,
    },
    {
      label: 'Business Profile & Proofs',
      href: '/owner/profile',
      icon: ShieldCheck,
      badge: 'Verified',
    },
    {
      label: 'Business Settings',
      href: '/owner/settings',
      icon: Settings,
    },
  ];

  const adminNavItems: NavItem[] = [
    {
      label: 'Governance Overview',
      href: '/admin/dashboard',
      icon: LayoutDashboard,
      exact: true,
    },
    {
      label: 'Analytics',
      href: '/admin/analytics',
      icon: TrendingUp,
    },
    {
      label: 'Reports',
      href: '/admin/reports',
      icon: FileText,
    },
    {
      label: 'User Management',
      href: '/admin/users',
      icon: UserCheck,
    },
    {
      label: 'Owner Applications',
      href: '/admin/owners',
      icon: Users,
    },
    {
      label: 'Security Staff',
      href: '/admin/staff',
      icon: Shield,
    },
    {
      label: 'Operations & Bookings',
      href: '/admin/bookings',
      icon: CalendarCheck,
    },
    {
      label: 'Live Vehicle Locator',
      href: '/admin/live-vehicles',
      icon: Car,
    },
    {
      label: 'Finance & Payments',
      href: '/admin/finance',
      icon: CreditCard,
    },
    {
      label: 'Communication Center',
      href: '/admin/email-center',
      icon: Mail,
    },
    {
      label: 'Reviews & Moderation',
      href: '/admin/reviews',
      icon: MessageSquareQuote,
    },
    {
      label: 'Facility Submissions',
      href: '/admin/facilities',
      icon: Building2,
    },
    {
      label: 'Official Parking Lots',
      href: '/admin/parking-lots',
      icon: Layers,
    },
    {
      label: 'Platform Settings',
      href: '/admin/settings',
      icon: Settings,
      exact: true,
    },
    {
      label: 'Admin Profile',
      href: '/admin/profile',
      icon: UserIcon,
      exact: true,
    },
  ];

  const securityNavItems: NavItem[] = [
    {
      label: 'Security Dashboard',
      href: '/security/dashboard',
      icon: LayoutDashboard,
      exact: true,
    },
    {
      label: 'QR Scanner',
      href: '/security/scan',
      icon: QrCode,
      exact: true,
    },
    {
      label: 'Manual Vehicle Lookup',
      href: '/security/manual-lookup',
      icon: Search,
      exact: true,
    },
    {
      label: '2D Live Viewer',
      href: '/security/live-viewer',
      icon: Grid3X3,
      exact: true,
    },
    {
      label: 'Walk-in Booking',
      href: '/security/walk-in',
      icon: UserPlus,
      exact: true,
    },
    {
      label: 'Vehicle Movement Logs',
      href: '/security/movement-logs',
      icon: FileText,
      exact: true,
    },
    {
      label: 'Incident Reports',
      href: '/security/incidents',
      icon: AlertTriangle,
      exact: true,
    },
    {
      label: 'Email Facility Owner',
      href: '/security/emailer',
      icon: Mail,
      exact: true,
    },
    {
      label: 'Notifications',
      href: '/security/notifications',
      icon: Bell,
      exact: true,
    },
    {
      label: 'Staff Profile & Post',
      href: '/security/profile',
      icon: UserIcon,
      exact: true,
    },
  ];

  const navItems = isCustomer
    ? customerNavItems
    : isOwner
      ? ownerNavItems
      : isAdmin
        ? adminNavItems
        : isSecurity
          ? securityNavItems
          : [];
  const hasSidebar = navItems.length > 0;

  const isLinkActive = (item: NavItem) => {
    if (item.exact) {
      return location.pathname === item.href;
    }
    return location.pathname.startsWith(item.href);
  };

  return (
    <div
      className={cn(
        'relative min-h-screen flex flex-col text-foreground bg-[#eef3fb]/60 dark:bg-[#050b18]/75',
        isLayoutDesigner && 'h-screen overflow-hidden',
      )}
    >
      {/* Apple Liquid Glass Ambient Mesh Backdrop (visible behind frosted glass layers) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="parkease-orb-1 absolute -top-32 left-1/5 h-[30rem] w-[30rem] rounded-full bg-orange-400/28 blur-[120px] dark:bg-orange-500/24" />
        <div className="parkease-orb-2 absolute top-1/4 -right-24 h-[32rem] w-[32rem] rounded-full bg-sky-400/26 blur-[130px] dark:bg-sky-500/22" />
        <div className="parkease-orb-3 absolute -bottom-28 left-1/3 h-[28rem] w-[28rem] rounded-full bg-indigo-400/22 blur-[120px] dark:bg-indigo-500/24" />
        <div className="parkease-orb-1 absolute top-2/3 -left-24 h-80 w-80 rounded-full bg-amber-300/22 blur-[110px] dark:bg-primary/18" />
      </div>

      {/* 1. GLOBAL TOP AUTHENTICATED HEADER (Houses Notification Center & Profile) */}
      <Header variant="authenticated" />

      <div
        className={cn(
          'relative flex-1 flex overflow-hidden',
          isLayoutDesigner ? 'h-[calc(100vh-4rem)]' : 'z-10',
        )}
      >
        {/* 2. SIDEBAR NAVIGATION (For Owner & Admin) */}
        {hasSidebar && (
          <>
            {/* Mobile Drawer Backdrop */}
            {mobileSidebarOpen && (
              <div
                className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
                onClick={() => setMobileSidebarOpen(false)}
              />
            )}

            {/* Sidebar Container */}
            <aside
              className={cn(
                'fixed inset-y-0 left-0 z-50 flex flex-col pt-16 transition-all duration-300 lg:static lg:pt-0 lg:z-10',
                'lg:my-3 lg:ml-3 lg:rounded-3xl border border-white/70 dark:border-white/15 bg-white/55 dark:bg-white/[0.06] backdrop-blur-3xl backdrop-saturate-180 shadow-[0_20px_48px_-12px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-[0_22px_52px_-12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.22)]',
                isCollapsed ? 'lg:w-16' : 'lg:w-64',
                mobileSidebarOpen ? 'w-64 translate-x-0' : '-translate-x-full lg:translate-x-0',
              )}
            >
              {/* Sidebar Header / Section Badge */}
              <div
                className={cn(
                  'border-b border-border/60 flex items-center transition-all',
                  isCollapsed ? 'p-2 justify-center' : 'p-4 justify-between',
                )}
              >
                {!isCollapsed && (
                  <div className="min-w-0 pr-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                      {isCustomer
                        ? 'Customer Portal'
                        : isOwner
                          ? 'Parking Owner Portal'
                          : isSecurity
                            ? 'Security Staff Portal'
                            : 'Administration Portal'}
                    </span>
                    <p className="text-xs font-semibold text-foreground truncate max-w-[170px]">
                      {user?.fullName || 'Control Hub'}
                    </p>
                  </div>
                )}

                {/* Desktop Collapse / Expand Toggle Button */}
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    'hidden lg:flex text-muted-foreground hover:text-foreground cursor-pointer transition-colors',
                    isCollapsed ? 'h-10 w-10 rounded-xl hover:bg-muted/80' : 'h-7 w-7',
                  )}
                  onClick={() => setIsCollapsed(!isCollapsed)}
                  title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                  {isCollapsed ? (
                    <ChevronRight className="h-4 w-4" />
                  ) : (
                    <ChevronLeft className="h-4 w-4" />
                  )}
                </Button>

                {/* Mobile Close Button */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden h-8 w-8"
                  onClick={() => setMobileSidebarOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {/* Navigation Links */}
              <nav
                className={cn(
                  'flex-1 overflow-y-auto overflow-x-hidden space-y-1.5',
                  isCollapsed ? 'p-2' : 'p-3',
                )}
              >
                {navItems.map((item) => {
                  const active = isLinkActive(item);
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setMobileSidebarOpen(false)}
                      className={cn(
                        'transition-all duration-200 group relative',
                        isCollapsed
                          ? cn(
                              'h-11 w-11 mx-auto rounded-xl flex items-center justify-center',
                              active
                                ? 'bg-primary text-primary-foreground shadow-sm ring-2 ring-primary/25'
                                : 'text-muted-foreground hover:text-foreground hover:bg-muted/70',
                            )
                          : cn(
                              'flex items-center gap-3 px-3 py-2.5 rounded-2xl text-xs font-medium',
                              active
                                ? 'bg-primary text-primary-foreground font-semibold shadow-[0_8px_20px_-6px_rgba(255,106,0,0.55),inset_0_1px_0_rgba(255,255,255,0.35)]'
                                : 'text-muted-foreground hover:text-foreground hover:bg-white/60 dark:hover:bg-white/10',
                            ),
                      )}
                      title={item.label}
                    >
                      <Icon
                        className={cn(
                          'shrink-0 transition-transform duration-200 group-hover:scale-105',
                          isCollapsed ? 'h-5 w-5' : 'h-4 w-4',
                          active
                            ? 'text-primary-foreground'
                            : 'text-muted-foreground group-hover:text-foreground',
                        )}
                      />

                      {!isCollapsed && <span className="flex-1 truncate">{item.label}</span>}

                      {!isCollapsed && item.badge !== undefined && (
                        <Badge
                          variant={active ? 'secondary' : 'default'}
                          className={cn(
                            'text-[10px] px-1.5 py-0 h-4 min-w-4 flex items-center justify-center font-mono font-bold',
                            active
                              ? 'bg-primary-foreground text-primary'
                              : 'bg-primary text-primary-foreground',
                          )}
                        >
                          {item.badge}
                        </Badge>
                      )}

                      {/* Clean indicator dot in collapsed mode */}
                      {isCollapsed && item.badge !== undefined && (
                        <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-card" />
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* Sidebar Footer */}
              {!isCollapsed ? (
                <div className="p-3 border-t border-border/60 bg-muted/20">
                  <div className="p-2.5 rounded-lg bg-card border border-border/60 space-y-1 text-xs">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-muted-foreground">Account Status:</span>
                      <span className="font-semibold text-emerald-600">Active</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-muted-foreground">Role:</span>
                      <span className="font-mono text-muted-foreground">{roleCode || 'USER'}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-3 border-t border-border/60 flex items-center justify-center">
                  <div
                    className="h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20"
                    title="Account Active"
                  />
                </div>
              )}
            </aside>
          </>
        )}

        {/* 3. MAIN CONTENT VIEW */}
        <div
          className={cn(
            'flex-1 flex flex-col min-w-0',
            isLayoutDesigner ? 'overflow-hidden h-full' : 'overflow-y-auto',
          )}
        >
          {/* Mobile Sidebar Trigger Bar (Only if hasSidebar) */}
          {hasSidebar && (
            <div className="lg:hidden flex items-center justify-between px-4 py-2.5 border-b border-border/60 bg-card/50">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setMobileSidebarOpen(true)}
                className="gap-2 text-xs"
              >
                <Menu className="h-4 w-4" />
                {isCustomer ? 'Customer Menu' : isOwner ? 'Owner Menu' : 'Admin Menu'}
              </Button>
              <span className="text-xs text-muted-foreground font-medium">
                {isCustomer
                  ? 'Smart Parking Portal'
                  : isOwner
                    ? 'Parking Owner Control'
                    : 'Admin Governance'}
              </span>
            </div>
          )}

          <main
            className={cn(
              'customer-liquid-glass relative flex-1 w-full',
              isLayoutDesigner ? 'pb-0 h-full overflow-hidden' : 'pb-10',
            )}
          >
            <Outlet />
          </main>

          {!isLayoutDesigner && (
            <footer
              data-slot="dashboard-footer"
              className="relative overflow-hidden px-4 py-3.5 text-center text-[11px] text-muted-foreground sm:px-6 lg:mx-4 lg:mb-3 lg:rounded-2xl border border-white/60 dark:border-white/12 bg-white/55 dark:bg-white/[0.05] backdrop-blur-2xl backdrop-saturate-180 shadow-[0_8px_28px_-10px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.16)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 flex items-center justify-center opacity-[0.26]"
              >
                <span className="parkease-watermark-gradient text-xl font-black tracking-[0.35em] uppercase whitespace-nowrap">
                  PARKEASE &bull; PARTH DESAI
                </span>
              </div>
              <div className="relative z-10 flex flex-col items-center justify-between gap-1.5 sm:flex-row">
                <span>&copy; {new Date().getFullYear()} ParkEase. All rights reserved.</span>
                <span>
                  Created &amp; Maintained by{' '}
                  <span className="font-semibold text-foreground/85">Parth Desai</span>
                </span>
              </div>
            </footer>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
