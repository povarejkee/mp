import { HttpContext, HttpParams } from '@angular/common/http';
import { computed, inject, Injectable, Signal } from '@angular/core';
import { PortalAlertService } from '@core/services/portal-alert.service';
import { SHOW_ERROR_ALERT } from '@core/tokens/http-context.token';
import { TAlertRef } from '@front/kit/alert';
import { excludeEmptyProps } from '@ngmd/utils/handlers';
import { useApiHub } from '@ngmd/utils/http';
import { State, useState } from '@ngmd/utils/state';
import { Store, useStore } from '@ngmd/utils/store';
import { PayoutsFiltersService } from '@pages/payouts/services/payouts-filters.service';
import { PayoutsState } from '@pages/payouts/state';

import { PayoutsApiHub } from '../api';
import { IPayouts } from '../interfaces';
import { PayoutsStore } from '../store';
import { TPayoutsQueryParams, TReportBody } from '../types';

@Injectable()
export class PayoutsService {
  public apiHub$: PayoutsApiHub = useApiHub(PayoutsApiHub);
  private store: Store<PayoutsStore> = useStore(PayoutsStore);
  private state: State<PayoutsState> = useState(PayoutsState);
  private alertService: PortalAlertService = inject(PortalAlertService);
  private filtersService: PayoutsFiltersService = inject(PayoutsFiltersService);

  public isMoreLoading: Signal<boolean> = computed(() => {
    return this.apiHub$.payouts$.loading() && Boolean(this.store.payouts()?.continuationToken);
  });

  public getPayouts(
    filters?: Partial<TPayoutsQueryParams>,
    continuationToken?: string,
    isShowMore?: boolean,
  ): void {
    const loadingFlag: keyof PayoutsState = !continuationToken ? 'isLoading' : 'isMoreLoading';

    this.state[loadingFlag].set(true);

    const queryParams: Partial<TPayoutsQueryParams> & { continuationToken?: string } = {
      ...filters,
    };

    if (continuationToken) {
      queryParams.continuationToken = continuationToken;
    }

    this.apiHub$.payouts$.send({
      httpOptions: {
        params: new HttpParams({
          fromObject: excludeEmptyProps(queryParams),
        }),
        context: new HttpContext().set(SHOW_ERROR_ALERT, isShowMore),
      },
      connect: {
        next: (payload: IPayouts) => this.afterGetPayouts(payload, continuationToken),
        error: () => this.afterErrorGetPayouts(continuationToken),
      },
    });
  }

  private afterGetPayouts(payload: IPayouts, continuationToken: string): void {
    const loadingFlag: keyof PayoutsState = !continuationToken ? 'isLoading' : 'isMoreLoading';

    if (continuationToken) {
      this.store.payouts.update((data: IPayouts) => {
        return {
          payouts: [...data.payouts, ...payload.payouts],
          continuationToken: payload.continuationToken,
        };
      });
    } else {
      this.store.payouts.set(payload);
    }

    this.state[loadingFlag].set(false);
    this.filtersService.closeDrawer();
  }

  private afterErrorGetPayouts(continuationToken: string): void {
    const loadingFlag: keyof PayoutsState = !continuationToken ? 'isLoading' : 'isMoreLoading';

    this.state[loadingFlag].set(false);
  }

  public getPayoutById(payoutId: string): void {
    this.apiHub$.payoutById$.send({
      urlOptions: { params: { payoutId } },
    });
  }

  public createReport(reportBody: TReportBody): void {
    const alertRef: TAlertRef = this.alertService.show({
      appearance: 'calm',
      icon: 'animated_loading',
      text: 'Your report is generating, please wait...',
      autoClose: 0,
    });

    this.alertService.keepAlertRef(alertRef);

    this.apiHub$.report$.send(reportBody, {
      connect: {
        next: () => this.afterReport(),
        error: () => this.afterErrorCreateReport(),
      },
    });
  }

  private afterReport(): void {
    this.alertService.closeAlert();
  }

  private afterErrorCreateReport(): void {
    this.alertService.closeAlert();
  }
}
