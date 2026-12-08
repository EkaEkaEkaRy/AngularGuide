import { Routes } from '@angular/router';
import { App } from './app';
import { HomePage } from './pages/home-page/home-page';
import { GuidePage } from './pages/guide-page/guide-page';

export const routes: Routes = [
    {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    component: HomePage
  },
  {
    path: 'guide',
    component: GuidePage
  }
];
