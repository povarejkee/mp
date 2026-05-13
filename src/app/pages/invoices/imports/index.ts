import { Provider, Type } from '@angular/core';
import { DownloadService } from '@core/services/download.service';
import { ButtonComponent } from '@front/kit/button';
import { provideApiHub } from '@ngmd/utils/http';
import { provideState } from '@ngmd/utils/state';
import { provideStore } from '@ngmd/utils/store';

import { InvoicesApiHub } from '../api';
import { InvoicesTableComponent } from '../components/invoices-table/invoices-table.component';
import { InvoicesService } from '../services';
import { InvoicesState } from '../state';
import { InvoicesStore } from '../store';

export const InvoicesImports: Type<unknown>[] = [
  ButtonComponent,
  InvoicesTableComponent,
];

export const InvoicesProviders: Provider[] = [
  provideApiHub(InvoicesApiHub),
  provideStore(InvoicesStore),
  provideState(InvoicesState),
  DownloadService,
  InvoicesService,
];
