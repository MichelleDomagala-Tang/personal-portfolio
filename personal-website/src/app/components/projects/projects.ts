import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService, Project } from '../../services/portfolio';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class ProjectsComponent {
  projects = computed(() => this.portfolioService.getProjects());
  selectedFilter = signal<string>('all');

  filteredProjects = computed(() => {
    const filter = this.selectedFilter();
    const allProjects = this.projects();
    
    switch (filter) {
      case 'featured':
        return allProjects.filter(p => p.featured);
      case 'web':
        return allProjects.filter(p => 
          p.techStack.some(tech => ['Angular', 'React', 'Vue', 'TypeScript', 'JavaScript'].includes(tech))
        );
      case 'mobile':
        return allProjects.filter(p => 
          p.techStack.some(tech => ['React Native', 'Flutter', 'Swift', 'Kotlin'].includes(tech))
        );
      default:
        return allProjects;
    }
  });

  constructor(private portfolioService: PortfolioService) {}

  setFilter(filter: string): void {
    this.selectedFilter.set(filter);
  }
}
