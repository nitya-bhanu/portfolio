import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { slideInOver, fadeInAnimation } from '../../animations/cinematic.animations';

export interface Project {
  id: string;
  title: string;
  tag: string;
  description: string;
  problem: string;
  solution: string;
  tech: string[];
  link?: string;
  linkText?: string;
  type: 'large' | 'medium' | 'small';
}

@Component({
  selector: 'app-bento-grid',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  templateUrl: './bento-grid.component.html',
  styleUrl: './bento-grid.component.css',
  animations: [slideInOver, fadeInAnimation]
})
export class BentoGridComponent {
  selectedProject: Project | null = null;

  projects: Project[] = [
    {
      id: 'arg',
      title: 'api-response-guard',
      tag: 'Open Source Authority',
      description: 'Zero-config API shape monitoring for Node.js. High-performance middleware to prevent breaking changes in production.',
      problem: 'Enterprise APIs often suffer from "Shape Drift" where production updates break consumers without notice. Manual monitoring is error-prone and slow.',
      solution: 'Developed a high-performance, asynchronous monitoring middleware that snapshots response shapes and alerts engineers of drifts in real-time with zero runtime overhead.',
      tech: ['Node.js', 'TypeScript', 'Jest', 'NPM'],
      link: 'https://www.npmjs.com/package/api-response-guard',
      linkText: 'View on NPM',
      type: 'large'
    },
    {
      id: 'zf',
      title: 'ZenFinance',
      tag: 'Financial Suite',
      description: 'Angular + Netlify Functions. Features a "Credibility Matrix" for verifying financial social media content.',
      problem: 'Retail investors struggle with misinformation on social media, lacking a technical framework to verify financial claims.',
      solution: 'Built a serverless-driven suite that cross-references claims against real-time market data and historical accuracy scores using custom verification algorithms.',
      tech: ['Angular', 'Node.js', 'Serverless', 'RxJS'],
      link: 'https://zen-fin.netlify.app',
      linkText: 'Live App',
      type: 'medium'
    },
    {
      id: 'kb',
      title: 'Kokobae Bakery',
      tag: 'Full-Stack/UX',
      description: 'End-to-end E-commerce with Spring Boot & JWT. Features real-time filtering and a custom management dashboard.',
      problem: 'Legacy e-commerce systems often lack the real-time responsiveness required for modern premium bakery logistics.',
      solution: 'Engineered a reactive Spring Boot backend with JWT security and a rich Angular frontend, reducing order latency and improving product discovery speed.',
      tech: ['Spring Boot', 'Java', 'Angular', 'JWT'],
      link: 'https://kokobae-bakery.netlify.app',
      linkText: 'Visit Site',
      type: 'medium'
    },
    {
      id: 'sc',
      title: 'studCart',
      tag: 'Marketplace',
      description: 'P2P commerce platform with a real-time bidding engine and location-based search.',
      problem: 'Student marketplaces often lack trust mechanisms and real-time interaction for negotiation.',
      solution: 'Implemented a real-time bidding engine and geolocation-based discovery to increase transaction speed and peer-to-peer reliability.',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      type: 'small'
    },
    {
      id: 'sa',
      title: 'Spotify Analysis',
      tag: 'Data Science',
      description: 'Leveraged statistical modeling to analyze popularity trends and provide data-driven insights.',
      problem: 'Music curators need more than just play counts; they need behavioral trend analysis to predict content success.',
      solution: 'Applied statistical modeling to large-scale Spotify datasets to identify growth patterns and engagement metrics for proactive content strategy.',
      tech: ['Python', 'Pandas', 'Statistics', 'Matplotlib'],
      type: 'small'
    }
  ];

  selectProject(project: Project) {
    this.selectedProject = project;
    document.body.style.overflow = 'hidden';
  }

  closeProject() {
    this.selectedProject = null;
    document.body.style.overflow = 'auto';
  }
}
