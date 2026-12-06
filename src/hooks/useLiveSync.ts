import { useEffect, useRef } from 'react';
import { getSocket } from '@/lib/socket';

export interface LiveSyncOptions {
  /**
   * Background polling interval in milliseconds while tab is visible.
   * Default: 6000ms (6 seconds).
   */
  intervalMs?: number;

  /**
   * Socket event names to listen to for instant zero-latency updates.
   */
  events?: string[];

  /**
   * Whether live synchronization is enabled. Default: true.
   */
  enabled?: boolean;
}

const DEFAULT_EVENTS = [
  'slot_status_changed',
  'booking_status_changed',
  'facility_status_changed',
  'staff_status_changed',
  'incident_updated',
  'new_notification',
  'admin_notification',
  'slot:status_changed',
  'booking:vehicle_entered',
  'booking:vehicle_exited',
  'parking:occupancy_changed',
];

/**
 * useLiveSync
 *
 * Keeps page state, badges, transition updates, 2D layouts, and data fresh
 * silently in the background without triggering full-page skeleton flicker (ghost reload).
 */
export function useLiveSync(
  onSync: () => void | Promise<void>,
  options: LiveSyncOptions = {},
): void {
  const { intervalMs = 6000, events = DEFAULT_EVENTS, enabled = true } = options;

  const onSyncRef = useRef(onSync);
  onSyncRef.current = onSync;

  const isSyncingRef = useRef(false);
  const eventsKey = events.join(',');

  useEffect(() => {
    if (!enabled) return;

    const runSync = async () => {
      if (isSyncingRef.current) return;
      isSyncingRef.current = true;
      try {
        await onSyncRef.current();
      } catch (err) {
        console.warn('[useLiveSync] Background sync warning:', err);
      } finally {
        isSyncingRef.current = false;
      }
    };

    // 1. Instantaneous Socket.IO updates
    const socket = getSocket();
    const handleEvent = () => {
      void runSync();
    };

    const eventList = eventsKey ? eventsKey.split(',') : [];
    eventList.forEach((ev) => socket.on(ev, handleEvent));

    // 2. Smooth silent heartbeat interval while document is active/visible
    const timer = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        void runSync();
      }
    }, intervalMs);

    return () => {
      clearInterval(timer);
      eventList.forEach((ev) => socket.off(ev, handleEvent));
    };
  }, [enabled, intervalMs, eventsKey]);
}
