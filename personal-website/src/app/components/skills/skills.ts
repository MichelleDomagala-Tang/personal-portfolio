import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio';

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class SkillsComponent {
  skillsData = computed(() => this.portfolioService.getSkills());
  portfolioData = computed(() => this.portfolioService.getPortfolioData());

  totalSkills = computed(() => {
    return this.skillsData().reduce((total: number, category) => total + category.items.length, 0);
  });

  yearsExperience = computed(() => this.portfolioData().experience);

  completedProjects = computed(() => this.portfolioData().projects.length);

  constructor(private portfolioService: PortfolioService) {}
}
