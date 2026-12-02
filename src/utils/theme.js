import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'lac-theme';
const EVENT = 'lac-theme-change';

const systemPrefersDark = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-color-scheme: dark)').matches;

const readStored = () => {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'dark' || v === 'light' ? v : null;
  } catch {
    return null;
  }
};

export const getTheme = () => readStored() ?? (systemPrefersDark() ? 'dark' : 'light');

export const applyTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#14120f' : '#ebe2d0');
};

export const setTheme = (theme) => {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* storage unavailable: theme still applies for this session */
  }
  applyTheme(theme);
  window.dispatchEvent(new Event(EVENT));
};

const subscribe = (cb) => {
  window.addEventListener(EVENT, cb);
  window.addEventListener('storage', cb);
  const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
  const onSystem = () => {
    // Only follow the OS while the user hasn't picked a theme explicitly.
    if (!readStored()) {
      applyTheme(getTheme());
      cb();
    }
  };
  mq?.addEventListener?.('change', onSystem);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener('storage', cb);
    mq?.removeEventListener?.('change', onSystem);
  };
};

export const useTheme = () => {
  const theme = useSyncExternalStore(subscribe, getTheme, () => 'light');
  return [theme, setTheme];
};
