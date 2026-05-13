import { Provider, Type } from '@angular/core';
import { ActionBarComponent } from '@core/components/action-bar/action-bar.component';
import { OverrideErrorStrategyService } from '@core/modules/form/services/override-error-strategy.service';
import { provideApiHub } from '@ngmd/utils/http';
import { provideState } from '@ngmd/utils/state';
import { provideStore } from '@ngmd/utils/store';
import { InfiniteScrollDirective } from 'ngx-infinite-scroll';

import { PayoutsApiHub } from '../api';
import { PayoutsFiltersComponent } from '../components/payouts-filters/payouts-filters.component';
import { PayoutsTableComponent } from '../components/payouts-table/payouts-table.component';
import { PayoutsService } from '../services/payouts.service';
import { PayoutsFiltersService } from '../services/payouts-filters.service';
import { PayoutsQueryStateService } from '../services/payouts-query-state.service';
import { PayoutsState } from '../state';
import { PayoutsStore } from '../store';

export const PayoutsImports: Type<unknown>[] = [
  PayoutsTableComponent,
  InfiniteScrollDirective,
  ActionBarComponent,
  PayoutsFiltersComponent,
] as const;

export const PayoutsProviders: Provider[] = [
  PayoutsService,
  OverrideErrorStrategyService,
  provideApiHub(PayoutsApiHub),
  provideState(PayoutsState),
  provideStore(PayoutsStore),
  PayoutsFiltersService,
  PayoutsQueryStateService,
] as const;
