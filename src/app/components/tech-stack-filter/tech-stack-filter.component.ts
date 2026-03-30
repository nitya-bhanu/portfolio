import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

interface TechStackItem {
  name: string;
  category: string;
  proficiency: number;
  projects: string[];
  icon: string;
  color: string;
}

interface FilterOption {
  category: string;
  label: string;
  color: string;
  count: number;
}

@Component({
  selector: 'app-tech-stack-filter',
  standalone: true,
  imports: [CommonModule, FormsModule, ScrollRevealDirective],
  templateUrl: './tech-stack-filter.component.html',
  styleUrls: ['./tech-stack-filter.component.css']
})
export class TechStackFilterComponent implements OnInit {
  techStack: TechStackItem[] = [];
  filteredTechStack: TechStackItem[] = [];
  selectedFilters: string[] = [];
  filterOptions: FilterOption[] = [];
  searchTerm: string = '';
  sortBy: 'name' | 'proficiency' = 'name';
  isExpanded: boolean = false;

  ngOnInit() {
    this.initializeTechStack();
    this.initializeFilterOptions();
    this.applyFilters();
  }

  toggleExpanded() {
    this.isExpanded = !this.isExpanded;
  }

  private initializeTechStack() {
    this.techStack = [
      // Frontend Technologies
      { name: 'Angular', category: 'frontend', proficiency: 95, projects: ['arg'], icon: '🅰️', color: '#dd0031' },
      { name: 'React', category: 'frontend', proficiency: 85, projects: [], icon: '⚛️', color: '#61dafb' },
      { name: 'TypeScript', category: 'frontend', proficiency: 90, projects: ['arg'], icon: '📘', color: '#3178c6' },
      { name: 'HTML5', category: 'frontend', proficiency: 95, projects: ['arg'], icon: '📄', color: '#e34c26' },
      { name: 'SCSS', category: 'frontend', proficiency: 88, projects: ['arg'], icon: '🎨', color: '#cf649a' },
      
      // Backend Technologies
      { name: 'Java', category: 'backend', proficiency: 92, projects: ['arg'], icon: '☕', color: '#007396' },
      { name: 'Spring Boot', category: 'backend', proficiency: 90, projects: ['arg'], icon: '🍃', color: '#6db33f' },
      { name: 'Node.js', category: 'backend', proficiency: 85, projects: [], icon: '🟢', color: '#339933' },
      { name: 'Express', category: 'backend', proficiency: 82, projects: [], icon: '🚂', color: '#000000' },
      
      // Data Technologies
      { name: 'MongoDB', category: 'data', proficiency: 85, projects: ['arg'], icon: '🍃', color: '#47a248' },
      { name: 'MySQL', category: 'data', proficiency: 88, projects: ['arg'], icon: '🐬', color: '#4479a1' },
      { name: 'Oracle SQL', category: 'data', proficiency: 80, projects: [], icon: '🗃️', color: '#f80000' },
      
      // Cloud & DevOps
      { name: 'AWS', category: 'cloud', proficiency: 78, projects: [], icon: '☁️', color: '#ff9900' },
      { name: 'Azure', category: 'cloud', proficiency: 82, projects: ['arg'], icon: '☁️', color: '#0078d4' },
      { name: 'Git', category: 'devops', proficiency: 92, projects: ['arg'], icon: '📦', color: '#f05032' },
      { name: 'Jenkins', category: 'devops', proficiency: 75, projects: [], icon: '🔧', color: '#d24939' },
      
      // Testing & Quality
      { name: 'Jest', category: 'testing', proficiency: 85, projects: [], icon: '🃏', color: '#c21325' },
      { name: 'JUnit', category: 'testing', proficiency: 88, projects: ['arg'], icon: '🧪', color: '#25a162' },
      { name: 'SonarQube', category: 'testing', proficiency: 80, projects: [], icon: '📊', color: '#4e9bcd' }
    ];
  }

  private initializeFilterOptions() {
    const categories = [...new Set(this.techStack.map(item => item.category))];
    
    this.filterOptions = categories.map(category => ({
      category,
      label: this.formatCategoryLabel(category),
      color: this.getCategoryColor(category),
      count: this.techStack.filter(item => item.category === category).length
    }));
  }

  formatCategoryLabel(category: string): string {
    const labels: { [key: string]: string } = {
      frontend: 'Frontend',
      backend: 'Backend',
      data: 'Data & Databases',
      cloud: 'Cloud Services',
      devops: 'DevOps & Tools',
      testing: 'Testing & Quality'
    };
    return labels[category] || category;
  }

  getCategoryIcon(category: string): string {
    const icons: { [key: string]: string } = {
      frontend: '🎨',
      backend: '⚙️',
      data: '🗄️',
      cloud: '☁️',
      devops: '🔧',
      testing: '🧪'
    };
    return icons[category] || '💻';
  }

  getCategoryColor(category: string): string {
    const colors: { [key: string]: string } = {
      frontend: '#3b82f6',
      backend: '#f59e0b',
      data: '#8b5cf6',
      cloud: '#06b6d4',
      devops: '#10b981',
      testing: '#ef4444'
    };
    return colors[category] || '#64748b';
  }

  toggleFilter(category: string) {
    const index = this.selectedFilters.indexOf(category);
    if (index > -1) {
      this.selectedFilters.splice(index, 1);
    } else {
      this.selectedFilters.push(category);
    }
    this.applyFilters();
  }

  clearAllFilters() {
    this.selectedFilters = [];
    this.searchTerm = '';
    this.applyFilters();
  }

  applyFilters() {
    this.filteredTechStack = this.techStack.filter(item => {
      // Category filter
      const matchesCategory = this.selectedFilters.length === 0 || 
        this.selectedFilters.includes(item.category);
      
      // Search filter
      const matchesSearch = this.searchTerm === '' || 
        item.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      return matchesCategory && matchesSearch;
    });

    this.sortTechStack();
  }

  sortTechStack() {
    this.filteredTechStack.sort((a, b) => {
      switch (this.sortBy) {
        case 'proficiency':
          return b.proficiency - a.proficiency;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });
  }

  onSearchChange() {
    this.applyFilters();
  }

  onSortChange() {
    this.applyFilters();
  }

  getProficiencyColor(proficiency: number): string {
    if (proficiency >= 90) return '#10b981';
    if (proficiency >= 80) return '#3b82f6';
    if (proficiency >= 70) return '#f59e0b';
    return '#ef4444';
  }

  getProficiencyLabel(proficiency: number): string {
    if (proficiency >= 90) return 'Expert';
    if (proficiency >= 80) return 'Advanced';
    if (proficiency >= 70) return 'Intermediate';
    return 'Beginner';
  }

  isFilterActive(category: string): boolean {
    return this.selectedFilters.includes(category);
  }

  getActiveFilterCount(): number {
    return this.selectedFilters.length;
  }
}
