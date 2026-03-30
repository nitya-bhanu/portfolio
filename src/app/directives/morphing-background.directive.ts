import { Directive, ElementRef, Renderer2, OnInit, OnDestroy } from '@angular/core';

@Directive({
  selector: '[appMorphingBackground]',
  standalone: true
})
export class MorphingBackgroundDirective implements OnInit, OnDestroy {
  private animationId?: number;
  private patterns: string[] = [];
  private currentPattern = 0;
  private time = 0;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    this.initializePatterns();
    this.createBackground();
    this.startAnimation();
  }

  ngOnDestroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }

  private initializePatterns() {
    this.patterns = [
      // Code pattern
      `data:image/svg+xml,%3Csvg width="60" height="60" xmlns="http://www.w3.org/2000/svg"%3E%3Cdefs%3E%3Cpattern id="code" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse"%3E%3Crect width="60" height="60" fill="%230a0a0a"/%3E%3Ctext x="5" y="15" font-family="monospace" font-size="10" fill="%233b82f6"%3Efunction()%3C/text%3E%3Ctext x="5" y="30" font-family="monospace" font-size="10" fill="%2310b981"%3Econst data%3C/text%3E%3Ctext x="5" y="45" font-family="monospace" font-size="10" fill="%23f59e0b"%3Ereturn()%3C/text%3E%3C/pattern%3E%3C/defs%3E%3Crect width="100%25" height="100%25" fill="url(%23code)"/%3E%3C/svg%3E`,
      
      // Circuit pattern
      `data:image/svg+xml,%3Csvg width="40" height="40" xmlns="http://www.w3.org/2000/svg"%3E%3Cdefs%3E%3Cpattern id="circuit" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse"%3E%3Crect width="40" height="40" fill="%230a0a0a"/%3E%3Ccircle cx="20" cy="20" r="2" fill="%233b82f6"/%3E%3Cpath d="M20 20 L20 5 M20 20 L35 20 M20 20 L20 35 M20 20 L5 20" stroke="%233b82f6" stroke-width="1" opacity="0.3"/%3E%3C/pattern%3E%3C/defs%3E%3Crect width="100%25" height="100%25" fill="url(%23circuit)"/%3E%3C/svg%3E`,
      
      // Binary pattern
      `data:image/svg+xml,%3Csvg width="30" height="30" xmlns="http://www.w3.org/2000/svg"%3E%3Cdefs%3E%3Cpattern id="binary" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse"%3E%3Crect width="30" height="30" fill="%230a0a0a"/%3E%3Ctext x="2" y="10" font-family="monospace" font-size="8" fill="%2310b981" opacity="0.6"%3E01%3C/text%3E%3Ctext x="16" y="20" font-family="monospace" font-size="8" fill="%23f59e0b" opacity="0.6"%3E10%3C/text%3E%3Ctext x="2" y="25" font-family="monospace" font-size="8" fill="%233b82f6" opacity="0.6"%3E11%3C/text%3E%3C/pattern%3E%3C/defs%3E%3Crect width="100%25" height="100%25" fill="url(%23binary)"/%3E%3C/svg%3E`,
      
      // Node pattern
      `data:image/svg+xml,%3Csvg width="50" height="50" xmlns="http://www.w3.org/2000/svg"%3E%3Cdefs%3E%3Cpattern id="nodes" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse"%3E%3Crect width="50" height="50" fill="%230a0a0a"/%3E%3Ccircle cx="25" cy="25" r="3" fill="%238b5cf6" opacity="0.4"/%3E%3Ccircle cx="10" cy="10" r="2" fill="%233b82f6" opacity="0.3"/%3E%3Ccircle cx="40" cy="40" r="2" fill="%2310b981" opacity="0.3"/%3E%3Cpath d="M10 10 L25 25 L40 40" stroke="%23474869" stroke-width="1" opacity="0.2"/%3E%3C/pattern%3E%3C/defs%3E%3Crect width="100%25" height="100%25" fill="url(%23nodes)"/%3E%3C/svg%3E`,
      
      // Grid pattern
      `data:image/svg+xml,%3Csvg width="60" height="60" xmlns="http://www.w3.org/2000/svg"%3E%3Cdefs%3E%3Cpattern id="grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse"%3E%3Crect width="60" height="60" fill="%230a0a0a"/%3E%3Cpath d="M0 0 L60 0 L60 60 L0 60 Z" stroke="%233b82f6" stroke-width="0.5" fill="none" opacity="0.2"/%3E%3Cpath d="M20 0 L20 60 M40 0 L40 60 M0 20 L60 20 M0 40 L60 40" stroke="%23474869" stroke-width="0.5" opacity="0.1"/%3E%3C/pattern%3E%3C/defs%3E%3Crect width="100%25" height="100%25" fill="url(%23grid)"/%3E%3C/svg%3E`
    ];
  }

  private createBackground() {
    this.renderer.setStyle(this.el.nativeElement, 'position', 'fixed');
    this.renderer.setStyle(this.el.nativeElement, 'top', '0');
    this.renderer.setStyle(this.el.nativeElement, 'left', '0');
    this.renderer.setStyle(this.el.nativeElement, 'width', '100%');
    this.renderer.setStyle(this.el.nativeElement, 'height', '100%');
    this.renderer.setStyle(this.el.nativeElement, 'z-index', '-1');
    this.renderer.setStyle(this.el.nativeElement, 'opacity', '0.1');
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'opacity 2s ease-in-out');
  }

  private startAnimation() {
    const animate = () => {
      this.time += 0.01;
      
      // Change pattern every 8 seconds
      const patternIndex = Math.floor(this.time / 8) % this.patterns.length;
      
      if (patternIndex !== this.currentPattern) {
        this.currentPattern = patternIndex;
        this.morphToPattern(this.patterns[patternIndex]);
      }
      
      // Subtle floating animation
      const floatY = Math.sin(this.time * 0.5) * 10;
      const floatX = Math.cos(this.time * 0.3) * 5;
      
      this.renderer.setStyle(this.el.nativeElement, 'transform', `translate(${floatX}px, ${floatY}px)`);
      
      this.animationId = requestAnimationFrame(animate);
    };
    
    animate();
  }

  private morphToPattern(patternUrl: string) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    img.onload = () => {
      if (ctx) {
        // Create morphing effect
        this.renderer.setStyle(this.el.nativeElement, 'opacity', '0.05');
        
        setTimeout(() => {
          this.renderer.setStyle(this.el.nativeElement, 'background-image', `url(${patternUrl})`);
          this.renderer.setStyle(this.el.nativeElement, 'background-size', 'cover');
          this.renderer.setStyle(this.el.nativeElement, 'background-position', 'center');
          
          setTimeout(() => {
            this.renderer.setStyle(this.el.nativeElement, 'opacity', '0.1');
          }, 100);
        }, 500);
      }
    };
    
    img.src = patternUrl;
  }
}
