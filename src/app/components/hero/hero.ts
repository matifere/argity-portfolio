import { Component } from '@angular/core';
import { ScrollAnimationDirective } from '../../directives/scroll-animation';

@Component({
  selector: 'app-hero',
  imports: [ScrollAnimationDirective],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class Hero {

}
