import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio';
import { ThemeService, Theme } from '../../services/theme';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent {
  portfolioData = computed(() => this.portfolioService.getPortfolioData());
  currentTheme = computed(() => this.themeService.currentTheme());
  isScrolled = signal(false);
  mobileMenuOpen = signal(false);

  constructor(
    private portfolioService: PortfolioService,
    private themeService: ThemeService
  ) {
    this.setupScrollListener();
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.set(!this.mobileMenuOpen());
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  private setupScrollListener(): void {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        this.isScrolled.set(window.scrollY > 50);
      });
    }
  }
}
