import { Routes } from '@angular/router';
import { canDeactivateGuard } from '@core/guards/can-deactivate.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'general',
  },
  {
    path: 'general',
    canDeactivate: [canDeactivateGuard],
    loadComponent: () =>
      import('../modules/general/general.component').then(
        ({ GeneralComponent }) => GeneralComponent,
      ),
  },
  {
    path: 'security',
    loadComponent: () =>
      import('../modules/security/security.component').then(
        ({ SecurityComponent }) => SecurityComponent,
      ),
  },
  {
    path: 'faster-payments',
    loadComponent: () =>
      import('../modules/faster-payments/faster-payments.component').then(
        ({ FasterPaymentsComponent }) => FasterPaymentsComponent,
      ),
  },
  {
    path: 'websites',
    loadComponent: () =>
      import('../modules/websites/websites.component').then(
        ({ WebsitesComponent }) => WebsitesComponent,
      ),
  },
];
