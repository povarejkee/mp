import { NgComponentOutlet } from '@angular/common';
import { Provider, Type } from '@angular/core';
import { ActionBarComponent } from '@core/components/action-bar/action-bar.component';
import { ButtonComponent } from '@front/kit/button';
import { ChipComponent } from '@front/kit/chip';
import { TableFiltersComponent } from '@front/table';
import { provideApiHub } from '@ngmd/utils/http';
import { provideState } from '@ngmd/utils/state';
import { provideStore } from '@ngmd/utils/store';
import { PayinsApiHub } from '@pages/payins/api';
import { PayinsTableComponent } from '@pages/payins/components/payins-table/payins-table.component';
import { PayinsService } from '@pages/payins/services/payins.service';
import { PayinsStore } from '@pages/payins/store';

import { PayinsFiltersDrawerComponent } from '../components/payins-filters-drawer/payins-filters-drawer.component';
import { PayinsFiltersService } from '../services/payins-filters.service';
import { PayinsQueryStateService } from '../services/payins-query-state.service';
import { PayinsState } from '../state/payins.state';

export const PayinsImports: Type<unknown>[] = [
  // angular
  NgComponentOutlet,

  // libs
  ChipComponent,
  ButtonComponent,
  TableFiltersComponent,

  // app
  ActionBarComponent,
  PayinsTableComponent,
  PayinsFiltersDrawerComponent,
];

export const PayinsProviders: Provider[] = [
  provideApiHub(PayinsApiHub),
  provideStore(PayinsStore),
  provideState(PayinsState),
  PayinsService,
  PayinsQueryStateService,
  PayinsFiltersService,
];
