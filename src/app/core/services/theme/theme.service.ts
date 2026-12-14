import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  computed,
  effect,
  inject,
  Injectable,
  PLATFORM_ID,
  signal,
} from '@angular/core';

export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

/**
 * Storage key. The inline script in src/index.html reads the same key before
 * first paint to avoid a flash of the wrong theme — keep the two in sync.
 */
const STORAGE_KEY = 'theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly systemPrefersDark = signal(false);

  /** What the user asked for — 'system' defers to the OS setting. */
  readonly preference = signal<ThemePreference>('system');

  /** What is actually on screen once 'system' has been resolved. */
  readonly resolved = computed<ResolvedTheme>(() => {
    const preference = this.preference();
    if (preference !== 'system') return preference;
    return this.systemPrefersDark() ? 'dark' : 'light';
  });

  readonly isDark = computed(() => this.resolved() === 'dark');

  constructor() {
    if (this.isBrowser) {
      this.preference.set(this.readStoredPreference());

      const query = this.document.defaultView!.matchMedia(
        '(prefers-color-scheme: dark)'
      );
      this.systemPrefersDark.set(query.matches);
      query.addEventListener('change', (event) =>
        this.systemPrefersDark.set(event.matches)
      );
    }

    effect(() => {
      const isDark = this.isDark();
      const preference = this.preference();
      if (!this.isBrowser) return;

      this.document.documentElement.classList.toggle('dark', isDark);
      this.persist(preference);
    });
  }

  set(preference: ThemePreference): void {
    this.preference.set(preference);
  }

  /** Flips to the opposite of what is currently rendered. */
  toggle(): void {
    this.preference.set(this.isDark() ? 'light' : 'dark');
  }

  private readStoredPreference(): ThemePreference {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored === 'light' || stored === 'dark' ? stored : 'system';
    } catch {
      // Private browsing or storage disabled — fall back to the OS setting.
      return 'system';
    }
  }

  private persist(preference: ThemePreference): void {
    try {
      if (preference === 'system') {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, preference);
      }
    } catch {
      // Non-fatal: the theme still applies for this page view.
    }
  }
}
