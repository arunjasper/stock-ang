import { Routes } from '@angular/router';
export const routes: Routes = [
    { path: '', loadComponent: () => import('./pages/stock/stock').then(m => m.Stock) },
    { path: 'watchlist', loadComponent: () => import('./pages/watch-list/watch-list').then(m => m.WatchList) },
    { path: 'portfolio', loadComponent: () => import('./pages/portfolio/portfolio').then(m => m.Portfolio) },
    { path: '**', redirectTo: '', pathMatch: 'full' }
];
