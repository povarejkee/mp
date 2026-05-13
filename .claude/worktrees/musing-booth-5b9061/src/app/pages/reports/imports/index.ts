import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Provider, Type } from '@angular/core';
import { DownloadService } from '@core/services/download.service';
import { PortalModalService } from '@core/services/portal-modal.service';
import { ButtonComponent } from '@front/kit/button';
import { provideApiHub } from '@ngmd/utils/http';
import { provideState } from '@ngmd/utils/state';
import { provideStore } from '@ngmd/utils/store';
import { ReportsService } from '@pages/reports/services';
import { ReportsState } from '@pages/reports/state';
import { ReportsStore } from '@pages/reports/store';

import { ReportsApiHub } from '../api';
import { ReportsTableComponent } from '../components/reports-table/reports-table.component';

export const ReportsImports: Type<unknown>[] = [
  // * Angular
  CurrencyPipe,
  DecimalPipe,

  // * Custom libs
  ButtonComponent,

  // * App
  ReportsTableComponent,
];

export const ReportsProviders: Provider[] = [
  provideApiHub(ReportsApiHub),
  provideStore(ReportsStore),
  provideState(ReportsState),
  DownloadService,
  ReportsService,
  PortalModalService,
];
