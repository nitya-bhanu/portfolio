import { Injectable, signal, effect } from '@angular/core';

export type Theme = 'dark' | 'light';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  // Use signal to manage theme state
  theme = signal<Theme>(this.getInitialTheme());

  constructor() {
    // Sync theme to localStorage and body class whenever it changes
    effect(() => {
      const currentTheme = this.theme();
      localStorage.setItem('theme', currentTheme);
      this.updateBodyClass(currentTheme);
    });
  }

  toggleTheme() {
    this.theme.update(current => current === 'dark' ? 'light' : 'dark');
  }

  setTheme(theme: Theme) {
    this.theme.set(theme);
  }

  private getInitialTheme(): Theme {
    const savedTheme = localStorage.getItem('theme') as Theme;
    if (savedTheme) return savedTheme;
    
    // Default to dark mode as requested
    return 'dark';
  }

  private updateBodyClass(theme: Theme) {
    const body = document.body;
    body.classList.remove('light-mode', 'dark-mode');
    body.classList.add(`${theme}-mode`);
    
    // Also update data-theme attribute for CSS targeting
    body.setAttribute('data-theme', theme);
  }
}
