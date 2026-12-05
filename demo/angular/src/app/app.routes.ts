import { Routes } from '@angular/router';
import { Home } from './pages/home';
import { About } from './pages/about';

export const routes: Routes = [
    { path: '', component: Home, title: 'CookieConsent with Angular' },
    { path: 'about', component: About, title: 'About' }
];
