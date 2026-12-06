import * as React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  LogOut,
  Menu,
  User as UserIcon,
  FileText,
  Volume2,
  VolumeX,
  CalendarCheck,
  LayoutDashboard,
  Home,
  Check,
  MousePointerClick,
  ChevronDown,
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { useAuthStore } from '@/stores/authStore';
import { getDashboardRoute, getRoleCode } from '@/components/auth/ProtectedRoute';
import { cn } from '@/lib/utils';
import {
  fetchNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  type AppNotification,
} from '@/api/notification.api';
import { playNotificationSound } from '@/lib/notificationSound';
import { getSocket } from '@/lib/socket';
import { getAvatarUrl } from '@/api/profile.api';
import {
  playPendingGreetingIfAny,
  isVoiceGreetingEnabled,
  setVoiceGreetingEnabled,
} from '@/utils/voiceGreeting';
import {
  TAP_SOUND_OPTIONS,
  getTapSoundPreset,
  setTapSoundPreset,
  type TapSoundId,
} from '@/utils/uiTapSound';

export interface HeaderProps {
  variant?: 'public' | 'auth' | 'authenticated' | 'auto';
  className?: string;
}

const publicNavItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Search Parking', href: '/customer/search' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact', href: '/contact' },
];

const HeaderCarLane: React.FC<{ className?: string }> = ({ className }) => (
  <div
    aria-hidden="true"
    className={cn(
      'pointer-events-none relative mx-4 hidden h-8 flex-1 items-center overflow-hidden rounded-full border border-white/50 bg-white/35 px-3 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] lg:mx-6 md:flex',
      className,
    )}
  >
    {/* Dashed smart-lane road center line */}
    <div className="w-full border-t border-dashed border-primary/35 dark:border-primary/40" />

    {/* Subtle Parking Bay Marker at lane end */}
    <span className="absolute right-2.5 flex h-4 w-4 items-center justify-center rounded-md border border-primary/40 bg-primary/15 text-[9px] font-black text-primary">
      P
    </span>

    {/* Animated ParkEase GT Supercar with Drift & Turbo Rush */}
    <div className="parkease-header-car absolute top-1/2 flex items-center">
      {/* Drift Tire Smoke Puffs */}
      <div className="parkease-drift-smoke pointer-events-none -mr-2 flex items-center gap-0.5">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300/60 blur-[2px] dark:bg-white/40" />
        <span className="h-3 w-3 rounded-full bg-slate-200/50 blur-[2.5px] dark:bg-white/30" />
      </div>

      {/* Turbo Speed & Tail-light Trail */}
      <span className="parkease-turbo-streak h-1 rounded-full bg-gradient-to-r from-transparent via-orange-500/70 to-rose-500 blur-[0.8px]" />

      {/* Sleek GT Supercar SVG */}
      <svg
        width="48"
        height="20"
        viewBox="0 0 64 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="-ml-1 drop-shadow-[0_3px_8px_rgba(255,106,0,0.5)]"
      >
        {/* Rear Spoiler Wing */}
        <path d="M5 9.2L9.5 9.2L11 11.4H7.2L5 9.2Z" fill="#ea580c" />
        <rect x="3.8" y="8.2" width="6.5" height="1.5" rx="0.7" fill="#fb923c" />

        {/* Sculpted Supercar Body */}
        <path
          d="M6.5 16.5C5.6 16.5 5 15.8 5.2 14.9L6.1 11.8C6.5 10.6 7.5 9.8 8.8 9.6L16.2 8.7L22.5 5.2C24.4 4.2 26.5 3.8 28.8 3.8H37.8C40.6 3.8 43.2 4.9 45.2 6.8L48.4 9.7L55.8 11.1C57.9 11.5 59.4 13.1 59.4 15.1V15.8C59.4 16.4 58.9 16.9 58.3 16.9H53.5C52.9 14.2 50.6 12.3 47.8 12.3C45 12.3 42.7 14.2 42.1 16.9H21.9C21.3 14.2 19 12.3 16.2 12.3C13.4 12.3 11.1 14.2 10.5 16.9H7.2C6.8 16.9 6.5 16.7 6.5 16.5Z"
          fill="url(#parkease-gt-body)"
        />

        {/* Glossy Top Specular Accent */}
        <path
          d="M23.5 5.6C25.2 4.8 27 4.5 29 4.5H37.5C39.8 4.5 41.8 5.3 43.4 6.7"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="0.9"
          strokeLinecap="round"
        />

        {/* Tinted Fastback Cabin */}
        <path
          d="M20.2 9.4L24.4 5.9C25.4 5.2 26.6 4.9 27.9 4.9H36.6C38.6 4.9 40.5 5.6 42 6.9L45.1 9.6L20.2 9.4Z"
          fill="url(#parkease-gt-glass)"
        />

        {/* Side Aero Intake & Accent */}
        <path d="M27.5 13.2L35.5 12.2L34.2 14.3H27L27.5 13.2Z" fill="#0f172a" fillOpacity="0.45" />

        {/* Rear LED Tail-light Bar */}
        <rect x="5.4" y="12.2" width="2.8" height="1.3" rx="0.6" fill="#fb7185" />

        {/* Front LED Headlight */}
        <path d="M54.8 12.4L58.4 13.2L57.6 14.3L54.2 13.5L54.8 12.4Z" fill="#fef08a" />

        {/* Alloy Wheels with Brake Calipers */}
        <circle cx="16.2" cy="16.4" r="3.5" fill="#0f172a" stroke="#e2e8f0" strokeWidth="1.2" />
        <circle cx="16.2" cy="16.4" r="1.4" fill="#fb923c" />
        <circle cx="47.8" cy="16.4" r="3.5" fill="#0f172a" stroke="#e2e8f0" strokeWidth="1.2" />
        <circle cx="47.8" cy="16.4" r="1.4" fill="#fb923c" />

        <defs>
          <linearGradient
            id="parkease-gt-body"
            x1="5"
            y1="4"
            x2="59"
            y2="17"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#ea580c" />
            <stop offset="0.55" stopColor="#ff6a00" />
            <stop offset="1" stopColor="#fbbf24" />
          </linearGradient>
          <linearGradient
            id="parkease-gt-glass"
            x1="20"
            y1="5"
            x2="45"
            y2="10"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#0f172a" stopOpacity="0.92" />
            <stop offset="1" stopColor="#38bdf8" stopOpacity="0.55" />
          </linearGradient>
        </defs>
      </svg>

      {/* Headlight Beam Cone */}
      <span className="-ml-1 h-4 w-10 rounded-r-full bg-gradient-to-r from-amber-200/65 via-amber-200/20 to-transparent blur-[2.5px]" />
    </div>
  </div>
);

export const Header: React.FC<HeaderProps> = ({ variant = 'auto', className }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuthStore();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const roleCode = getRoleCode(user);
  const dashboardRoute = getDashboardRoute(roleCode, user);

  // Determine active variant
  let activeVariant = variant;
  if (activeVariant === 'auto') {
    if (['/login', '/register'].includes(location.pathname)) {
      activeVariant = 'auth';
    } else if (isAuthenticated) {
      activeVariant = 'authenticated';
    } else {
      activeVariant = 'public';
    }
  }

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch {
      navigate('/login');
    }
  };

  // Notifications State & Real-Time Sync
  const [unreadCount, setUnreadCount] = React.useState(0);
  const [recentNotifications, setRecentNotifications] = React.useState<AppNotification[]>([]);
  const [isNotifOpen, setIsNotifOpen] = React.useState(false);
  const [isBellRinging, setIsBellRinging] = React.useState(false);
  const [voiceEnabled, setVoiceEnabled] = React.useState<boolean>(isVoiceGreetingEnabled);
  const [tapSound, setTapSound] = React.useState<TapSoundId>(getTapSoundPreset);
  const [tapSoundExpanded, setTapSoundExpanded] = React.useState(false);
  const recentNotifIdsRef = React.useRef<Set<string>>(new Set());
  const ringTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  // Play queued welcome greeting on successful login/registration landing (runs once per auth session)
  React.useEffect(() => {
    if (isAuthenticated) {
      playPendingGreetingIfAny();
    }
  }, [isAuthenticated]);

  const triggerBellRing = React.useCallback(() => {
    setIsBellRinging(false);
    requestAnimationFrame(() => {
      setIsBellRinging(true);
      if (ringTimeoutRef.current) clearTimeout(ringTimeoutRef.current);
      ringTimeoutRef.current = setTimeout(() => {
        setIsBellRinging(false);
      }, 1200);
    });
  }, []);

  const fetchNotifSummary = React.useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const data = await fetchNotifications({ limit: 5 });
      setRecentNotifications(data.notifications);
      setUnreadCount(data.unreadCount);
    } catch {
      // silent fallback
    }
  }, [isAuthenticated]);

  React.useEffect(() => {
    if (!isAuthenticated) return;
    let isMounted = true;
    fetchNotifications({ limit: 5 })
      .then((data) => {
        if (isMounted) {
          setRecentNotifications(data.notifications);
          setUnreadCount(data.unreadCount);
        }
      })
      .catch(() => {
        // silent fallback
      });

    const socket = getSocket();

    const joinRooms = () => {
      if (user?._id) {
        socket.emit('join_user', user._id);
        socket.emit('join_owner', user._id);
        if (roleCode === 'ADMIN') socket.emit('join_admin');
      }
    };

    joinRooms();
    socket.on('connect', joinRooms);

    const handleNewNotif = (notif: AppNotification) => {
      // Content-based and ID-based robust deduplication within a 6-second window
      const contentKey = `${(notif.title || '').trim()}::${(notif.message || '').trim()}`;
      const idKey = notif._id
        ? String(notif._id)
        : notif.notificationReference
          ? String(notif.notificationReference)
          : null;

      if (
        (idKey && recentNotifIdsRef.current.has(idKey)) ||
        recentNotifIdsRef.current.has(contentKey)
      ) {
        return;
      }

      if (idKey) recentNotifIdsRef.current.add(idKey);
      recentNotifIdsRef.current.add(contentKey);

      setTimeout(() => {
        if (idKey) recentNotifIdsRef.current.delete(idKey);
        recentNotifIdsRef.current.delete(contentKey);
      }, 6000);

      // Instantaneous audio bell chime & visual bell ring animation
      playNotificationSound();
      triggerBellRing();

      toast.info(notif.title || 'New Notification', {
        id: `notif-${contentKey}`,
        description: notif.message,
        action: notif.actionUrl
          ? {
              label: 'View',
              onClick: () => navigate(notif.actionUrl!),
            }
          : undefined,
      });
      void fetchNotifSummary();
    };

    socket.on('new_notification', handleNewNotif);
    socket.on('admin_notification', handleNewNotif);

    const onFocus = () => void fetchNotifSummary();
    window.addEventListener('focus', onFocus);

    return () => {
      isMounted = false;
      socket.off('connect', joinRooms);
      socket.off('new_notification', handleNewNotif);
      socket.off('admin_notification', handleNewNotif);
      window.removeEventListener('focus', onFocus);
      if (ringTimeoutRef.current) clearTimeout(ringTimeoutRef.current);
    };
  }, [isAuthenticated, user?._id, roleCode, fetchNotifSummary, navigate, triggerBellRing]);

  // 1. Auth Header: Minimalist, clean, distraction-free
  if (activeVariant === 'auth') {
    return (
      <header
        data-slot="auth-header"
        className={cn(
          'flex w-full items-center justify-between border-b border-white/60 dark:border-white/12 bg-white/55 dark:bg-[#081228]/50 px-6 py-4 backdrop-blur-2xl backdrop-saturate-180 shadow-[0_8px_30px_-14px_rgba(15,23,42,0.12),inset_0_-1px_0_rgba(255,255,255,0.4)] dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.55),inset_0_-1px_0_rgba(255,255,255,0.08)]',
          className,
        )}
      >
        <Link to="/" className="relative flex items-center transition-opacity hover:opacity-90">
          <span
            aria-hidden="true"
            className="parkease-logo-aura pointer-events-none absolute -inset-x-2 -inset-y-1 rounded-full"
          />
          <img
            src="/brand/logo-light.png"
            alt="ParkEase - Smart Parking Platform"
            className="relative z-10 h-8 w-auto object-contain sm:h-9 dark:hidden"
          />
          <img
            src="/brand/logo-dark.png"
            alt="ParkEase - Smart Parking Platform"
            className="relative z-10 hidden h-8 w-auto object-contain sm:h-9 dark:block"
          />
        </Link>

        <HeaderCarLane />

        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <Link to="/">
              <Home className="h-4 w-4" />
              <span>Home</span>
            </Link>
          </Button>
          <ThemeToggle />
        </div>
      </header>
    );
  }

  // 2. Authenticated Header: Role-aware navigation and profile controls
  if (activeVariant === 'authenticated') {
    const initials = user?.fullName
      ? user.fullName
          .split(' ')
          .map((n) => n[0])
          .slice(0, 2)
          .join('')
          .toUpperCase()
      : 'U';

    const formatRoleName = (code?: string | null) => {
      switch (code) {
        case 'CUSTOMER':
          return 'Customer';
        case 'OWNER':
        case 'PARKING_OWNER':
          return 'Parking Owner';
        case 'SECURITY':
        case 'SECURITY_STAFF':
          return 'Security Staff';
        case 'ADMIN':
          return 'Administrator';
        default:
          return 'User';
      }
    };

    return (
      <header
        data-slot="authenticated-header"
        className={cn(
          'sticky top-0 z-40 flex w-full items-center justify-between px-4 py-3 sm:px-6 border-b border-white/60 dark:border-white/12 bg-white/55 dark:bg-[#081228]/50 backdrop-blur-2xl backdrop-saturate-180 shadow-[0_8px_30px_-14px_rgba(15,23,42,0.12),inset_0_-1px_0_rgba(255,255,255,0.4)] dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.55),inset_0_-1px_0_rgba(255,255,255,0.08)]',
          className,
        )}
      >
        <div className="flex items-center gap-6">
          <Link
            to={dashboardRoute}
            className="relative flex items-center transition-opacity hover:opacity-90"
          >
            <span
              aria-hidden="true"
              className="parkease-logo-aura pointer-events-none absolute -inset-x-2 -inset-y-1 rounded-full"
            />
            <img
              src="/brand/logo-light.png"
              alt="ParkEase"
              className="relative z-10 h-8 w-auto object-contain sm:h-9 dark:hidden"
            />
            <img
              src="/brand/logo-dark.png"
              alt="ParkEase"
              className="relative z-10 hidden h-8 w-auto object-contain sm:h-9 dark:block"
            />
          </Link>

          {/* Quick Context Navigation */}
          <nav className="hidden items-center gap-4 text-sm font-medium md:flex">
            <Link
              to={dashboardRoute}
              className={cn(
                'text-muted-foreground transition-colors hover:text-foreground',
                location.pathname === dashboardRoute && 'font-semibold text-primary',
              )}
            >
              Dashboard
            </Link>
            {roleCode === 'CUSTOMER' && (
              <>
                <Link
                  to="/customer/search"
                  className={cn(
                    'text-muted-foreground transition-colors hover:text-foreground',
                    location.pathname === '/customer/search' && 'font-semibold text-primary',
                  )}
                >
                  Search Parking
                </Link>
                <Link
                  to="/customer/bookings"
                  className={cn(
                    'text-muted-foreground transition-colors hover:text-foreground',
                    location.pathname.startsWith('/customer/booking') &&
                      'font-semibold text-primary',
                  )}
                >
                  My Bookings
                </Link>
              </>
            )}
          </nav>
        </div>

        <HeaderCarLane className="hidden xl:flex" />

        {/* Authenticated Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />

          {/* Notifications Dropdown */}
          <DropdownMenu open={isNotifOpen} onOpenChange={setIsNotifOpen}>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="relative cursor-pointer"
                aria-label="Notifications"
              >
                <Bell
                  className={cn(
                    'h-4 w-4 transition-transform',
                    isBellRinging && 'animate-bell-ring text-primary',
                  )}
                />
                {unreadCount > 0 && (
                  <span
                    className={cn(
                      'absolute -top-1 -right-1 flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground font-mono transition-transform',
                      isBellRinging
                        ? 'scale-125 ring-2 ring-primary/40 animate-pulse'
                        : 'animate-in zoom-in',
                    )}
                  >
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-80 sm:w-96 p-0 shadow-lg rounded-xl" align="end">
              <div className="flex items-center justify-between p-3 border-b border-border/60 bg-muted/20">
                <div className="flex items-center gap-2 font-semibold text-xs text-foreground">
                  <Bell className="h-3.5 w-3.5 text-primary" />
                  <span>Notifications</span>
                  {unreadCount > 0 && (
                    <Badge className="text-[10px] h-4 px-1.5 font-mono bg-primary">
                      {unreadCount} New
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-2.5">
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={async (e) => {
                        e.stopPropagation();
                        await markAllNotificationsAsRead();
                        setUnreadCount(0);
                        setRecentNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
                        toast.success('Marked all as read.');
                      }}
                      className="text-[11px] text-primary hover:underline font-medium cursor-pointer"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-border/40">
                {recentNotifications.length === 0 ? (
                  <div className="p-8 text-center text-xs text-muted-foreground">
                    No recent notifications
                  </div>
                ) : (
                  recentNotifications.map((n) => (
                    <div
                      key={n._id}
                      className={`p-3 text-xs transition-colors hover:bg-muted/30 cursor-pointer flex items-start gap-2.5 ${
                        !n.isRead ? 'bg-primary/5' : ''
                      }`}
                      onClick={() => {
                        setIsNotifOpen(false);
                        if (!n.isRead) void markNotificationAsRead(n._id);
                        navigate(
                          n.actionUrl ||
                            (roleCode === 'ADMIN'
                              ? '/admin/notifications'
                              : roleCode === 'OWNER' || roleCode === 'PARKING_OWNER'
                                ? '/owner/notifications'
                                : roleCode === 'CUSTOMER'
                                  ? '/customer/notifications'
                                  : '/notifications'),
                        );
                      }}
                    >
                      <div className="mt-0.5 shrink-0">
                        {!n.isRead ? (
                          <span className="block h-2 w-2 rounded-full bg-primary" />
                        ) : (
                          <span className="block h-2 w-2 rounded-full bg-muted-foreground/30" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0 space-y-0.5">
                        <p className="font-semibold text-foreground truncate">{n.title}</p>
                        <p className="text-[11px] text-muted-foreground line-clamp-2 leading-tight">
                          {n.message}
                        </p>
                        <p className="text-[10px] text-muted-foreground/70 pt-0.5">
                          {formatDistanceToNow(new Date(n.createdAt), { addSuffix: true })}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="p-2 border-t border-border/60 bg-muted/10 text-center">
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full text-xs font-semibold text-primary h-8 cursor-pointer"
                  onClick={() => {
                    setIsNotifOpen(false);
                    navigate(
                      roleCode === 'ADMIN'
                        ? '/admin/notifications'
                        : roleCode === 'OWNER' || roleCode === 'PARKING_OWNER'
                          ? '/owner/notifications'
                          : roleCode === 'CUSTOMER'
                            ? '/customer/notifications'
                            : '/notifications',
                    );
                  }}
                >
                  View all notifications &rarr;
                </Button>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="relative h-9 w-9 rounded-full p-0"
                aria-label="User profile menu"
              >
                <Avatar className="h-9 w-9 border border-border">
                  {user?.profileImage && (
                    <AvatarImage
                      src={getAvatarUrl(user.profileImage)}
                      alt={user.fullName || 'User'}
                    />
                  )}
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="truncate font-medium text-sm leading-none text-foreground">
                    {user?.fullName || 'ParkEase User'}
                  </p>
                  <p className="truncate text-xs leading-none text-muted-foreground">
                    {user?.email || user?.mobileNumber || ''}
                  </p>
                  <div className="pt-1">
                    <Badge variant="secondary" className="text-[10px] font-semibold">
                      {formatRoleName(roleCode)}
                    </Badge>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer" onClick={() => navigate(dashboardRoute)}>
                <LayoutDashboard className="mr-2 h-4 w-4" />
                <span>Dashboard</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                className="cursor-pointer"
                onClick={() =>
                  navigate(
                    roleCode === 'ADMIN'
                      ? '/admin/profile'
                      : roleCode === 'OWNER' || roleCode === 'PARKING_OWNER'
                        ? '/owner/profile'
                        : roleCode === 'SECURITY_STAFF' || roleCode === 'SECURITY'
                          ? '/security/profile'
                          : '/customer/profile',
                  )
                }
              >
                <UserIcon className="mr-2 h-4 w-4" />
                <span>My Profile</span>
              </DropdownMenuItem>
              {roleCode === 'CUSTOMER' && (
                <DropdownMenuItem
                  className="cursor-pointer"
                  onClick={() => navigate('/customer/bookings')}
                >
                  <CalendarCheck className="mr-2 h-4 w-4" />
                  <span>My Bookings</span>
                </DropdownMenuItem>
              )}
              <DropdownMenuItem
                className="cursor-pointer flex items-center justify-between"
                onClick={() =>
                  navigate(
                    roleCode === 'ADMIN'
                      ? '/admin/notifications'
                      : roleCode === 'OWNER' || roleCode === 'PARKING_OWNER'
                        ? '/owner/notifications'
                        : roleCode === 'CUSTOMER'
                          ? '/customer/notifications'
                          : '/notifications',
                  )
                }
              >
                <div className="flex items-center">
                  <Bell className="mr-2 h-4 w-4" />
                  <span>Notifications</span>
                </div>
                {unreadCount > 0 && (
                  <Badge className="text-[10px] h-4 px-1 font-mono">{unreadCount}</Badge>
                )}
              </DropdownMenuItem>
              {(roleCode === 'PARKING_OWNER' || roleCode === 'OWNER') && (
                <DropdownMenuItem
                  className="cursor-pointer"
                  onClick={() => navigate('/owner/profile')}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  <span>Business Documents</span>
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="cursor-pointer text-xs flex items-center justify-between"
                onClick={() => {
                  const nextState = !voiceEnabled;
                  setVoiceEnabled(nextState);
                  setVoiceGreetingEnabled(nextState);
                  toast.success(nextState ? 'Voice greetings enabled.' : 'Voice greetings muted.');
                }}
              >
                <div className="flex items-center gap-2">
                  {voiceEnabled ? (
                    <Volume2 className="h-4 w-4 text-primary" />
                  ) : (
                    <VolumeX className="h-4 w-4 text-muted-foreground" />
                  )}
                  <span>Voice Greeting</span>
                </div>
                <Badge
                  variant={voiceEnabled ? 'default' : 'outline'}
                  className="text-[10px] px-1.5 py-0 h-4"
                >
                  {voiceEnabled ? 'On' : 'Muted'}
                </Badge>
              </DropdownMenuItem>
              <DropdownMenuItem
                className="cursor-pointer text-xs flex items-center justify-between"
                onSelect={(e) => {
                  e.preventDefault();
                  setTapSoundExpanded((prev) => !prev);
                }}
              >
                <div className="flex items-center gap-2">
                  <MousePointerClick className="h-4 w-4 text-primary" />
                  <span>Tap Sound</span>
                </div>
                <div className="flex items-center gap-1">
                  <Badge
                    variant={tapSound === 'off' ? 'outline' : 'secondary'}
                    className="text-[10px] px-1.5 py-0 h-4"
                  >
                    {TAP_SOUND_OPTIONS.find((o) => o.id === tapSound)?.label || 'Soft Glass'}
                  </Badge>
                  <ChevronDown
                    className={cn(
                      'h-3.5 w-3.5 text-muted-foreground transition-transform duration-200',
                      tapSoundExpanded && 'rotate-180',
                    )}
                  />
                </div>
              </DropdownMenuItem>
              {tapSoundExpanded && (
                <div className="px-2 py-1.5 space-y-1">
                  <div className="grid grid-cols-2 gap-1">
                    {TAP_SOUND_OPTIONS.map((opt) => {
                      const active = tapSound === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          data-tap-option="true"
                          onClick={(e) => {
                            e.stopPropagation();
                            setTapSound(opt.id);
                            setTapSoundPreset(opt.id);
                            toast.success(
                              opt.id === 'off' ? 'Tap sound muted.' : `Tap sound: ${opt.label}`,
                            );
                          }}
                          className={cn(
                            'flex items-center justify-between gap-1 rounded-lg px-2 py-1.5 text-[11px] font-medium transition-all cursor-pointer border',
                            active
                              ? 'border-primary/60 bg-primary/15 text-primary font-semibold'
                              : 'border-white/15 bg-white/5 text-foreground/85 hover:bg-white/15',
                          )}
                        >
                          <span className="truncate">{opt.label}</span>
                          {active && <Check className="h-3 w-3 shrink-0 text-primary" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="cursor-pointer text-destructive focus:text-destructive"
                onClick={handleLogout}
              >
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
    );
  }

  // 3. Public Header: Comprehensive navigation, Login/Register buttons, Mobile Drawer
  return (
    <header
      data-slot="public-header"
      className={cn(
        'sticky top-0 z-40 flex w-full items-center justify-between border-b border-white/60 dark:border-white/12 bg-white/55 dark:bg-[#081228]/50 px-4 py-3 backdrop-blur-2xl backdrop-saturate-180 shadow-[0_8px_30px_-14px_rgba(15,23,42,0.12),inset_0_-1px_0_rgba(255,255,255,0.4)] dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.55),inset_0_-1px_0_rgba(255,255,255,0.08)] transition-all sm:px-8',
        className,
      )}
    >
      <div className="flex items-center gap-8">
        <Link to="/" className="relative flex items-center transition-opacity hover:opacity-90">
          <span
            aria-hidden="true"
            className="parkease-logo-aura pointer-events-none absolute -inset-x-2 -inset-y-1 rounded-full"
          />
          <img
            src="/brand/logo-light.png"
            alt="ParkEase"
            className="relative z-10 h-8 w-auto object-contain sm:h-9 dark:hidden"
          />
          <img
            src="/brand/logo-dark.png"
            alt="ParkEase"
            className="relative z-10 hidden h-8 w-auto object-contain sm:h-9 dark:block"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
          {publicNavItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  'transition-colors hover:text-foreground',
                  isActive ? 'font-semibold text-primary' : 'text-muted-foreground',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <HeaderCarLane className="hidden xl:flex" />

      {/* Right Desktop Actions */}
      <div className="hidden items-center gap-3 lg:flex">
        <ThemeToggle />
        <Button variant="ghost" asChild>
          <Link to="/login">Login</Link>
        </Button>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
          <Link to="/register">Register</Link>
        </Button>
      </div>

      {/* Mobile Drawer */}
      <div className="flex items-center gap-2 lg:hidden">
        <ThemeToggle />
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Open navigation menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="flex w-72 flex-col justify-between p-6">
            <div className="flex flex-col gap-6">
              <SheetHeader className="text-left">
                <SheetTitle>
                  <Link
                    to="/"
                    onClick={() => setMobileOpen(false)}
                    className="relative flex items-center"
                  >
                    <span
                      aria-hidden="true"
                      className="parkease-logo-aura pointer-events-none absolute -inset-x-2 -inset-y-1 rounded-full"
                    />
                    <img
                      src="/brand/logo-light.png"
                      alt="ParkEase"
                      className="relative z-10 h-8 w-auto object-contain dark:hidden"
                    />
                    <img
                      src="/brand/logo-dark.png"
                      alt="ParkEase"
                      className="relative z-10 hidden h-8 w-auto object-contain dark:block"
                    />
                  </Link>
                </SheetTitle>
              </SheetHeader>

              <nav className="flex flex-col gap-3">
                {publicNavItems.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-accent font-semibold text-primary'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="flex flex-col gap-2 pt-6 border-t border-border/60">
              <Button variant="outline" className="w-full" asChild>
                <Link to="/login" onClick={() => setMobileOpen(false)}>
                  Login
                </Link>
              </Button>
              <Button
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                asChild
              >
                <Link to="/register" onClick={() => setMobileOpen(false)}>
                  Register
                </Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};
