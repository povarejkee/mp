import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  Injector,
  OnDestroy,
  OnInit,
  Signal,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ButtonComponent } from '@front/kit/button';
import { DrawerService, TDrawerRef } from '@front/kit/drawer';
import { excludeEmptyProps, isNotNullish } from '@ngmd/utils/handlers';
import { useApiHub } from '@ngmd/utils/http';
import { State, useState } from '@ngmd/utils/state';
import { Store, useStore } from '@ngmd/utils/store';
import {
  EnSortByFilterValue,
  EnStatusFilter,
} from '@pages/payouts/components/payouts-filters/enums';
import { createReportBody } from '@pages/payouts/handlers';
import { TPayout } from '@pages/payouts/interfaces';
import { PayoutsFiltersService } from '@pages/payouts/services/payouts-filters.service';

import { PayoutsApiHub } from './api';
import { PayoutDetailsComponent } from './components/payout-details/payout-details.component';
import { PayoutsFiltersComponent } from './components/payouts-filters/payouts-filters.component';
import { PayoutsImports, PayoutsProviders } from './imports';
import { PayoutsService } from './services/payouts.service';
import { PayoutsQueryStateService } from './services/payouts-query-state.service';
import { PayoutsState } from './state';
import { PayoutsStore } from './store';
import { TPayoutsFilters, TPayoutsQueryParams, TReportBody } from './types';

@Component({
  selector: 'ng-payouts',
  imports: [
    PayoutsImports,
    ButtonComponent,
  ],
  providers: PayoutsProviders,
  templateUrl: './payouts.component.html',
  styleUrls: ['./payouts.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PayoutsComponent implements OnInit, OnDestroy {
  protected formService: PayoutsFiltersService = inject(PayoutsFiltersService);
  private queryStateService: PayoutsQueryStateService = inject(PayoutsQueryStateService);
  protected store: Store<PayoutsStore> = useStore(PayoutsStore);
  protected state: State<PayoutsState> = useState(PayoutsState);
  protected service: PayoutsService = inject(PayoutsService);
  private route: ActivatedRoute = inject(ActivatedRoute);
  protected apiHub$: PayoutsApiHub = useApiHub(PayoutsApiHub);
  private drawerRef: TDrawerRef = null;
  private drawerService: DrawerService = inject(DrawerService);
  private injector: Injector = inject(Injector);

  protected filtersCount: Signal<number> = computed(() => {
    const paramsState: Partial<TPayoutsFilters> = excludeEmptyProps(
      this.queryStateService.getParamsState(),
    );

    if (
      (paramsState.sortBy?.value ?? paramsState.sortBy) === EnSortByFilterValue.CREATED_DATE_ASC
    ) {
      delete paramsState?.sortBy;
    }

    if (!paramsState.findBy?.fieldValue) {
      delete paramsState?.findBy;
    }

    if (!paramsState.date?.dateRange) {
      delete paramsState?.date;
    }

    return Object.keys(paramsState).reduce((acc, field) => {
      if (Array.isArray(paramsState[field])) {
        return acc + paramsState[field].length;
      }

      return acc + 1;
    }, 0);
  });

  ngOnInit(): void {
    this.queryStateService.init();
    this.formService.init();
  }

  ngOnDestroy(): void {
    this.drawerRef?.close();
    this.drawerRef = null;
  }

  protected onRowSelect(selectedPayout: TPayout): void {
    if (selectedPayout.status === EnStatusFilter.Reversed) {
      this.state.selectedRow.set(selectedPayout);
      this.service.getPayoutById(selectedPayout.payoutId);
      if (isNotNullish(this.drawerRef)) {
        return;
      }
      this.showPayoutDetails(selectedPayout);
    }
  }

  private showPayoutDetails(payout: TPayout): void {
    this.drawerRef = this.drawerService.show(
      { component: PayoutDetailsComponent, injector: this.injector, context: { payout } },
      {
        isBackdropVisible: false,
        closeOnBackdropClick: false,
        title: 'Payouts details',
        onIconClose: () => {
          this.state.selectedRow.set(null);
          this.drawerRef.close();
          this.drawerRef = null;
        },
      },
    );
  }

  protected loadTableData(): void {
    const isMoreLoading: boolean = this.state.isMoreLoading();
    const continuationToken: string = this.store.payouts().continuationToken;
    const params: Partial<TPayoutsQueryParams> = this.route.snapshot.queryParams;

    if (continuationToken && !isMoreLoading) {
      this.service.getPayouts(params, this.store.payouts().continuationToken);
    }
  }

  protected showMore(): void {
    if (!this.state.isMoreLoading()) {
      const params: Partial<TPayoutsQueryParams> = this.route.snapshot.queryParams;
      const isShowMore: boolean = true;

      this.service.getPayouts(params, this.store.payouts().continuationToken, isShowMore);
    }
  }

  protected createReport(): void {
    const params: Partial<TPayoutsFilters> = this.queryStateService.getParamsState();
    const reportBody: TReportBody = createReportBody(params);

    this.service.createReport(reportBody);
  }

  protected onOpenFilters(): void {
    if (isNotNullish(this.drawerRef)) {
      return;
    }

    this.formService.openFilters(PayoutsFiltersComponent);
  }
}
