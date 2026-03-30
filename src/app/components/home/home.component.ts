import { Component } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { BentoGridComponent } from '../bento-grid/bento-grid.component';
import { TimelineComponent } from '../timeline/timeline.component';
import { SkillsComponent } from '../skills/skills.component';
import { EducationComponent } from '../education/education.component';
import { FooterComponent } from '../footer/footer.component';
import { TechStackFilterComponent } from '../tech-stack-filter/tech-stack-filter.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroComponent, BentoGridComponent, TimelineComponent, SkillsComponent, EducationComponent, FooterComponent, TechStackFilterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
