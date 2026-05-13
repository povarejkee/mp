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
import { DrawerService, TDrawerRef } from '@front/kit/drawer';
import { isNotNullish } from '@ngmd/utils/handlers';
import { useApiHub } from '@ngmd/utils/http';
import { State, useState } from '@ngmd/utils/state';
import { Store, useStore } from '@ngmd/utils/store';
import { TPayin } from '@pages/payins/interfaces';
import { PayinsService } from '@pages/payins/services/payins.service';
import { PayinsStore } from '@pages/payins/store';

import { PayinsApiHub } from './api';
import { PayinsDetailsComponent } from './components/payins-details/payins-details';
import { PayinsFiltersDrawerComponent } from './components/payins-filters-drawer/payins-filters-drawer.component';
import { PayinsImports, PayinsProviders } from './imports';
import { PayinsFiltersService } from './services/payins-filters.service';
import { PayinsQueryStateService } from './services/payins-query-state.service';
import { PayinsState } from './state/payins.state';
import { TQueryParamsData } from './types';

@Component({
  selector: 'ng-payins',
  imports: PayinsImports,
  providers: PayinsProviders,
  templateUrl: './payins.component.html',
  styleUrl: './payins.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PayinsComponent implements OnInit, OnDestroy {
  // * Injections
  protected service: PayinsService = inject(PayinsService);
  private injector: Injector = inject(Injector);
  private drawerService: DrawerService = inject(DrawerService);
  protected route: ActivatedRoute = inject(ActivatedRoute);
  protected queryStateService: PayinsQueryStateService = inject(PayinsQueryStateService);
  private formService: PayinsFiltersService = inject(PayinsFiltersService);

  // * API
  protected apiHub$: PayinsApiHub = useApiHub(PayinsApiHub);

  // * Store
  protected store: Store<PayinsStore> = useStore(PayinsStore);

  // * State
  protected payinsState: State<PayinsState> = useState(PayinsState);

  // * Computed
  protected isDataTableEmpty: Signal<boolean> = computed(() => {
    return this.store.payins()?.payins?.length === 0;
  });

  // props
  private drawerRef: TDrawerRef = null;

  // * Hooks
  ngOnInit(): void {
    this.init();
  }

  ngOnDestroy(): void {
    this.drawerRef?.close();
    this.drawerRef = null;
  }

  // * Methods
  private init(): void {
    this.queryStateService.init();
    this.formService.init();
    this.service.init();
  }

  protected onRowSelect(payin: TPayin): void {
    this.payinsState.selectedRow.set(payin);
    this.service.getPayinDetails(payin.transactionId);
    if (isNotNullish(this.drawerRef)) {
      return;
    }
    this.showPayinDetails();
  }

  protected createReport(): void {
    this.service.createReport(this.queryStateService.getParamsState());
  }

  protected loadTableData(): void {
    const isMoreLoading: boolean = this.payinsState.isPayinsMoreLoading();
    const continuationToken: string = this.store.payins()?.continuationToken;
    const params: Partial<TQueryParamsData> = this.route.snapshot.queryParams;

    if (continuationToken && !isMoreLoading) {
      this.service.getPayins(params, continuationToken);
    }
  }

  protected showMore(): void {
    if (!this.payinsState.isPayinsMoreLoading()) {
      const params: Partial<TQueryParamsData> = this.route.snapshot.queryParams;
      const isShowMore: boolean = true;

      this.service.getPayins(params, this.store.payins()?.continuationToken, isShowMore);
    }
  }

  protected showFilters(): void {
    if (isNotNullish(this.drawerRef)) {
      return;
    }

    this.formService.openFilters(PayinsFiltersDrawerComponent);
  }

  protected showPayinDetails(): void {
    this.drawerRef = this.drawerService.show(
      { component: PayinsDetailsComponent, injector: this.injector },
      {
        isBackdropVisible: false,
        title: 'Payin details',
        onIconClose: (): void => {
          this.payinsState.selectedRow.set(null);
          this.drawerRef.close();
          this.drawerRef = null;
        },
      },
    );
  }
}
