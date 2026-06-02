import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { PortfolioService } from '@core/services/portfolio.service';
import { ThemeService } from '@core/services/theme.service';
import { ThemeToggleComponent } from '@shared/components/theme-toggle/theme-toggle.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ThemeToggleComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  private readonly portfolio = inject(PortfolioService);
  protected readonly theme = inject(ThemeService);

  readonly navItems = this.portfolio.navItems;
  readonly profile = this.portfolio.profile;

  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);
  readonly activeFragment = signal<string>('');

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 24);
    this.updateActiveSection();
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  scrollToFragment(event: Event, fragment: string): void {
    event.preventDefault();
    this.closeMenu();
    const el = document.getElementById(fragment);
    if (!el) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', `#${fragment}`);
  }

  private updateActiveSection(): void {
    const offset = window.innerHeight * 0.35;
    let current = '';
    for (const item of this.navItems()) {
      const el = document.getElementById(item.fragment);
      if (el && el.getBoundingClientRect().top <= offset) {
        current = item.fragment;
      }
    }
    this.activeFragment.set(current);
  }
}
