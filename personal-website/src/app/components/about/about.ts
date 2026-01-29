import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class AboutComponent {
  portfolioData = computed(() => this.portfolioService.getPortfolioData());

  constructor(private portfolioService: PortfolioService) {}
}
