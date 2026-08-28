import { Component } from '@angular/core';
import { ScrollAnimationDirective } from '../../directives/scroll-animation';

@Component({
  selector: 'app-portfolio',
  imports: [ScrollAnimationDirective],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss'
})
export class Portfolio {
  showMaflexNotice(event: Event) {
    event.preventDefault();
    alert('Este proyecto es confidencial y de uso exclusivo de Maflex. No tiene acceso público, pero podemos mostrarte una demostración en vivo de su funcionamiento durante una reunión técnica.');
  }
}
