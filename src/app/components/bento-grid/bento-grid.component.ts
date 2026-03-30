import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-bento-grid',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  templateUrl: './bento-grid.component.html',
  styleUrl: './bento-grid.component.css'
})
export class BentoGridComponent {

}
