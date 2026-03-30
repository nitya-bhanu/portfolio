import { Directive, ElementRef, Renderer2, OnInit, OnDestroy } from '@angular/core';

@Directive({
  selector: '[appParallax]',
  standalone: true
})
export class ParallaxDirective implements OnInit, OnDestroy {
  private scrollListener?: () => void;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    this.scrollListener = this.renderer.listen('window', 'scroll', () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;
      const yPos = `translateY(${rate}px)`;
      
      this.renderer.setStyle(this.el.nativeElement, 'transform', yPos);
      this.renderer.setStyle(this.el.nativeElement, 'will-change', 'transform');
    });
  }

  ngOnDestroy() {
    if (this.scrollListener) {
      this.scrollListener();
    }
  }
}
