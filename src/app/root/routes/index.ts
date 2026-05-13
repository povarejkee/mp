import { Routes } from '@angular/router';
import { authGuardFn } from '@auth0/auth0-angular';
import { rolesGuard } from '@core/guards/roles.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('@pages/main/main.component').then(m => m.MainComponent),
    canActivate: [authGuardFn],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'credentials' },
      {
        path: 'credentials',
        canActivate: [rolesGuard],
        loadComponent: () =>
          import('@pages/credentials/credentials.component').then(
            ({ CredentialsComponent }) => CredentialsComponent,
          ),
      },
      {
        path: 'account-details',
        canActivate: [rolesGuard],
        loadComponent: () =>
          import('@pages/account-details/account-details.component').then(
            ({ AccountDetailsComponent }) => AccountDetailsComponent,
          ),
        loadChildren: () =>
          import('@pages/account-details/routes').then(
            ({ routes: accountDetailsRoutes }) => accountDetailsRoutes,
          ),
      },
      {
        path: 'payins',
        loadComponent: () =>
          import('@pages/payins/payins.component').then(({ PayinsComponent }) => PayinsComponent),
      },
      {
        path: 'payouts',
        loadComponent: () =>
          import('@pages/payouts/payouts.component').then(
            ({ PayoutsComponent }) => PayoutsComponent,
          ),
      },
      {
        path: 'reports',
        canActivate: [rolesGuard],
        loadComponent: () =>
          import('@pages/reports/reports.component').then(
            ({ ReportsComponent }) => ReportsComponent,
          ),
      },
      {
        path: 'invoices',
        loadComponent: () =>
          import('@pages/invoices/invoices.component').then(
            ({ InvoicesComponent }) => InvoicesComponent,
          ),
      },
      {
        path: 'logout',
        loadComponent: () =>
          import('@pages/logout/logout.component').then(({ LogoutComponent }) => LogoutComponent),
      },
    ],
  },
  {
    path: '**',
    loadComponent: () =>
      import('@pages/page-not-found/page-not-found.component').then(m => m.PageNotFoundComponent),
  },
];
