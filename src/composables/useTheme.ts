import { ref } from 'vue';

const isDark = ref(false);
let initialized = false;

export const applyTheme = (dark = isDark.value) => {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
};

export const initTheme = () => {
  if (typeof window === 'undefined') return;
  if (initialized) {
    applyTheme(isDark.value);
    return;
  }
  initialized = true;
  try {
    const saved = window.localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') {
      isDark.value = saved === 'dark';
    } else {
      isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
  } catch {
    isDark.value = false;
  }
  applyTheme(isDark.value);
};

export const toggleTheme = () => {
  isDark.value = !isDark.value;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem('theme', isDark.value ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }
  applyTheme(isDark.value);
};

export const useTheme = () => ({
  isDark,
  initTheme,
  toggleTheme,
  applyTheme,
});
