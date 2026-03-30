import { trigger, transition, style, animate, query, stagger, state } from '@angular/animations';

export const fadeInAnimation = trigger('fadeIn', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(10px)' }),
    animate('600ms cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
  ])
]);

export const staggerFadeIn = trigger('staggerFadeIn', [
  transition('* => *', [
    query(':enter', [
      style({ opacity: 0, transform: 'translateY(15px)' }),
      stagger(100, [
        animate('600ms cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ], { optional: true })
  ])
]);

export const slideInOver = trigger('slideInOver', [
  state('void', style({ transform: 'translateX(100%)' })),
  state('*', style({ transform: 'translateX(0)' })),
  transition(':enter', animate('500ms cubic-bezier(0.32, 0.72, 0, 1)')),
  transition(':leave', animate('400ms cubic-bezier(0.32, 0.72, 0, 1)', style({ transform: 'translateX(100%)' })))
]);

export const hoverScale = trigger('hoverScale', [
  state('idle', style({ transform: 'scale(1)' })),
  state('hover', style({ transform: 'scale(1.02)' })),
  transition('idle <=> hover', animate('250ms cubic-bezier(0.4, 0, 0.2, 1)'))
]);
