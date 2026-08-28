import { Component } from '@angular/core';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { Hero } from '../../components/hero/hero';
import { Services } from '../../components/services/services';
import { Portfolio } from '../../components/portfolio/portfolio';
import { ScrollAnimationDirective } from '../../directives/scroll-animation';

@Component({
  selector: 'app-home',
  imports: [Header, Footer, Hero, Services, Portfolio, ScrollAnimationDirective],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

}
