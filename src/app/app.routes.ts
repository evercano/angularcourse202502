import { Routes } from '@angular/router';
import { CounterPageComponent } from './pages/counter/counter-page.componets';
import { HeroPageComponent } from './pages/heros/hero-page.component';
import { DragonballPageComponent } from './pages/dragonball/dragonball-page.component';

export const routes: Routes = [
  {
    path: 'hero',
    component: HeroPageComponent
  },
  {
    path: 'dragonball',
    component: DragonballPageComponent
  },
  {
    path: '',
    component: CounterPageComponent
  },
  {
      path: '**',
      redirectTo: ''
  }
];
