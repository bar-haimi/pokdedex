import { Routes } from '@angular/router';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/main-layout/main-layout.component').then((m) => m.MainLayoutComponent),
    children: [
      { path: '', redirectTo: 'pokedex', pathMatch: 'full' },
      {
        path: 'pokedex',
        loadComponent: () =>
          import('./features/pokedex/pages/pokedex.page').then((m) => m.PokedexPage),
      },
      {
        path: 'trainer',
        loadComponent: () =>
          import('./features/trainer/pages/trainer.page').then((m) => m.TrainerPage),
        children: [
          { path: '', redirectTo: 'favorites', pathMatch: 'full' },
          {
            path: 'favorites',
            loadComponent: () =>
              import('./features/favorites/pages/favorites.page').then((m) => m.FavoritesPage),
          },
          {
            path: 'team',
            loadComponent: () => import('./features/team/pages/team.page').then((m) => m.TeamPage),
          },
        ],
      },
      {
        path: 'shop',
        loadComponent: () => import('./features/shop/pages/shop.page').then((m) => m.ShopPage),
      },
      {
        path: 'admin',
        canActivate: [adminGuard],
        loadComponent: () => import('./features/admin/pages/admin.page').then((m) => m.AdminPage),
      },
    ],
  },
];
