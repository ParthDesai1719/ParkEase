/**
 * Global UI Tap Sound Manager with 6 selectable sound presets + Mute ('off').
 * Uses preloaded HTMLAudioElement pools for reliable instant playback on tap/click.
 */

export type TapSoundId = 'glass' | 'pop' | 'wood' | 'chime' | 'mech' | 'pulse' | 'horn' | 'off';

export interface TapSoundOption {
  id: TapSoundId;
  label: string;
  file?: string;
}

export const TAP_SOUND_OPTIONS: TapSoundOption[] = [
  { id: 'glass', label: 'Soft Glass', file: '/sounds/tap-glass.wav' },
  { id: 'pop', label: 'Bubble Pop', file: '/sounds/tap-pop.wav' },
  { id: 'wood', label: 'Wooden Click', file: '/sounds/tap-wood.wav' },
  { id: 'chime', label: 'Crystal Bell', file: '/sounds/tap-chime.wav' },
  { id: 'mech', label: 'Mechanical Key', file: '/sounds/tap-mech.wav' },
  { id: 'pulse', label: 'Deep Pulse', file: '/sounds/tap-pulse.wav' },
  { id: 'horn', label: 'Car Horn', file: '/sounds/tap-horn.wav' },
  { id: 'off', label: 'Off (Muted)' },
];

const STORAGE_KEY = 'parkease_tap_sound';
const audioPools: Record<string, HTMLAudioElement[]> = {};
const poolIndices: Record<string, number> = {};
let lastTapAt = 0;

export function getTapSoundPreset(): TapSoundId {
  if (typeof window === 'undefined') return 'glass';
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as string | null;
    if (saved === 'unlock') return 'horn';
    if (saved && TAP_SOUND_OPTIONS.some((o) => o.id === saved)) {
      return saved as TapSoundId;
    }
  } catch {
    // ignore storage errors
  }
  return 'glass';
}

export function setTapSoundPreset(preset: TapSoundId): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, preset);
  } catch {
    // ignore storage errors
  }
  if (preset !== 'off') {
    ensurePoolForPreset(preset);
    playSoftTapSound(preset, true);
  }
}

function ensurePoolForPreset(preset: TapSoundId): HTMLAudioElement[] {
  if (typeof window === 'undefined' || preset === 'off') return [];
  if (audioPools[preset]) return audioPools[preset];

  const option = TAP_SOUND_OPTIONS.find((o) => o.id === preset);
  if (!option?.file) return [];

  const pool = Array.from({ length: 4 }, () => {
    const audio = new Audio(option.file);
    audio.volume = 0.65;
    audio.preload = 'auto';
    audio.load();
    return audio;
  });

  audioPools[preset] = pool;
  poolIndices[preset] = 0;
  return pool;
}

export function playSoftTapSound(overridePreset?: TapSoundId, force = false): void {
  const preset = overridePreset ?? getTapSoundPreset();
  if (preset === 'off') return;

  const nowMs = performance.now();
  if (!force && nowMs - lastTapAt < 80) return;
  lastTapAt = nowMs;

  try {
    const pool = ensurePoolForPreset(preset);
    if (pool.length === 0) return;

    const idx = poolIndices[preset] || 0;
    const audio = pool[idx % pool.length];
    poolIndices[preset] = idx + 1;
    audio.currentTime = 0;
    void audio.play().catch(() => {});
  } catch {
    // Ignore audio errors if blocked by browser policy
  }
}

export function initGlobalTapSound(): () => void {
  if (typeof window === 'undefined') return () => {};

  // Preload all presets so switching and playing is instantaneous
  TAP_SOUND_OPTIONS.forEach((opt) => {
    if (opt.id !== 'off') {
      ensurePoolForPreset(opt.id);
    }
  });

  const isOptionButton = (event: Event) => {
    const target = event.target as HTMLElement | null;
    return Boolean(target?.closest('[data-tap-option]'));
  };

  const handleMouseDown = (event: MouseEvent) => {
    if (event.button !== 0 || isOptionButton(event)) return;
    playSoftTapSound();
  };

  const handleTouchStart = (event: TouchEvent) => {
    if (isOptionButton(event)) return;
    playSoftTapSound();
  };

  const handleClick = (event: MouseEvent) => {
    if (isOptionButton(event)) return;
    playSoftTapSound();
  };

  window.addEventListener('mousedown', handleMouseDown, { capture: true, passive: true });
  window.addEventListener('touchstart', handleTouchStart, { capture: true, passive: true });
  window.addEventListener('click', handleClick, { capture: true, passive: true });

  return () => {
    window.removeEventListener('mousedown', handleMouseDown, { capture: true });
    window.removeEventListener('touchstart', handleTouchStart, { capture: true });
    window.removeEventListener('click', handleClick, { capture: true });
  };
}
