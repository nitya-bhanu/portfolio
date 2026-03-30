import { Directive, ElementRef, OnInit, Renderer2, Input } from '@angular/core';

@Directive({
  selector: '[appScrollReveal]',
  standalone: true
})
export class ScrollRevealDirective implements OnInit {
  @Input() delay: number = 0;
  @Input() duration: number = 800;
  @Input() direction: 'up' | 'down' | 'left' | 'right' = 'up';
  @Input() distance: number = 30;
  @Input() scale: number = 0.95;
  @Input() blur: boolean = true;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    // Set initial state based on direction
    const transforms = this.getInitialTransform();
    
    this.renderer.setStyle(this.el.nativeElement, 'opacity', '0');
    this.renderer.setStyle(this.el.nativeElement, 'transform', transforms);
    this.renderer.setStyle(this.el.nativeElement, 'filter', this.blur ? 'blur(4px)' : 'none');
    this.renderer.setStyle(this.el.nativeElement, 'transition', `all ${this.duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94) ${this.delay}ms`);
    this.renderer.setStyle(this.el.nativeElement, 'will-change', 'transform, opacity, filter');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Reveal animation
          this.renderer.setStyle(this.el.nativeElement, 'opacity', '1');
          this.renderer.setStyle(this.el.nativeElement, 'transform', 'translateY(0) translateX(0) scale(1)');
          this.renderer.setStyle(this.el.nativeElement, 'filter', 'blur(0)');
          
          // Add a subtle bounce effect
          setTimeout(() => {
            this.renderer.setStyle(this.el.nativeElement, 'transition', `all 300ms cubic-bezier(0.68, -0.55, 0.265, 1.55)`);
          }, this.duration + this.delay);
          
          observer.unobserve(this.el.nativeElement);
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: '50px 0px -50px 0px'
    });

    observer.observe(this.el.nativeElement);
  }

  private getInitialTransform(): string {
    const { direction, distance, scale } = this;
    
    switch (direction) {
      case 'up':
        return `translateY(${distance}px) scale(${scale})`;
      case 'down':
        return `translateY(-${distance}px) scale(${scale})`;
      case 'left':
        return `translateX(${distance}px) scale(${scale})`;
      case 'right':
        return `translateX(-${distance}px) scale(${scale})`;
      default:
        return `translateY(${distance}px) scale(${scale})`;
    }
  }
}
