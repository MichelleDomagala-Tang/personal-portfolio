import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio';

@Component({
  selector: 'app-hero',
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class HeroComponent {
  portfolioData = computed(() => this.portfolioService.getPortfolioData());
  greeting = signal('Hello there');
  isAnimated = signal(false);

  constructor(private portfolioService: PortfolioService) {
    this.setGreeting();
    setTimeout(() => this.isAnimated.set(true), 2000);
  }

  private setGreeting(): void {
    const hour = new Date().getHours();
    if (hour < 12) {
      this.greeting.set('Good morning');
    } else if (hour < 18) {
      this.greeting.set('Good afternoon');
    } else {
      this.greeting.set('Good evening');
    }
  }
}
