import { HttpContext, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PortalAlertService } from '@core/services/portal-alert.service';
import { SHOW_ERROR_ALERT } from '@core/tokens/http-context.token';
import { TAlertRef } from '@front/kit/alert';
import { excludeEmptyProps } from '@ngmd/utils/handlers';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { State, useState } from '@ngmd/utils/state';
import { Store, useStore } from '@ngmd/utils/store';
import { PayinsFiltersService } from '@pages/payins/services/payins-filters.service';

import { PayinsApiHub } from '../api';
import { mapFormDataToReportBody } from '../handlers';
import { IBanks, IPayinDetails, IPayins } from '../interfaces';
import { PayinsState } from '../state/payins.state';
import { PayinsStore } from '../store';
import { TFormData, TQueryParamsData, TReportBody } from '../types';

@Injectable()
export class PayinsService {
  protected route: ActivatedRoute = inject(ActivatedRoute);
  public apiHub$: ApiHub<PayinsApiHub> = useApiHub(PayinsApiHub);
  protected store: Store<PayinsStore> = useStore(PayinsStore);
  protected state: State<PayinsState> = useState(PayinsState);
  private alertService: PortalAlertService = inject(PortalAlertService);
  private filtersService: PayinsFiltersService = inject(PayinsFiltersService);

  public getPayins(
    filters?: Partial<TQueryParamsData>,
    continuationToken?: string,
    isShowMore?: boolean,
  ): void {
    const loadingFlag: keyof PayinsState = !continuationToken
      ? 'isPayinsLoading'
      : 'isPayinsMoreLoading';

    this.state[loadingFlag].set(true);

    const queryParams: Partial<TQueryParamsData> & { continuationToken?: string } = {
      ...filters,
    };

    if (continuationToken) {
      queryParams.continuationToken = continuationToken;
    }

    this.apiHub$.payins$.send({
      httpOptions: {
        params: new HttpParams({
          fromObject: excludeEmptyProps(queryParams),
        }),
        context: new HttpContext().set(SHOW_ERROR_ALERT, isShowMore),
      },
      connect: {
        next: (payload: IPayins) => this.afterGetPayins(payload, continuationToken),
        error: () => this.afterErrorGetPayins(continuationToken),
      },
    });
  }

  private afterGetPayins(payload: IPayins, continuationToken: string): void {
    const loadingFlag: keyof PayinsState = !continuationToken
      ? 'isPayinsLoading'
      : 'isPayinsMoreLoading';

    if (continuationToken) {
      this.store.payins.update((data: IPayins) => {
        return {
          payins: [...data.payins, ...payload.payins],
          continuationToken: payload.continuationToken,
        };
      });
    } else {
      this.store.payins.set(payload);
    }

    this.state[loadingFlag].set(false);
    this.filtersService.closeDrawer();
  }

  private afterErrorGetPayins(continuationToken: string): void {
    const loadingFlag: keyof PayinsState = !continuationToken
      ? 'isPayinsLoading'
      : 'isPayinsMoreLoading';

    this.state[loadingFlag].set(false);
  }

  public getBanks(): void {
    this.apiHub$.banks$.send({
      connect: {
        next: (payload: IBanks) => this.afterGetBanks(payload),
      },
    });
  }

  private afterGetBanks(payload: IBanks): void {
    this.store.banks.set(payload.banks);
  }

  public createReport(reportBody?: Partial<TFormData>, closeDialogFn?: () => void): void {
    const createdBody: TReportBody = this.createReportBody(reportBody);

    const alertRef: TAlertRef = this.alertService.show({
      appearance: 'calm',
      icon: 'animated_loading',
      text: 'Your report is generating, please wait...',
      autoClose: 0,
    });
    this.alertService.keepAlertRef(alertRef);

    this.apiHub$.report$.send(createdBody, {
      connect: {
        next: () => this.afterCreateReport(closeDialogFn),
        error: () => this.afterErrorCreateReport(closeDialogFn),
      },
    });
  }

  private createReportBody(formData: Partial<TFormData> = {}): TReportBody {
    return mapFormDataToReportBody(formData);
  }

  private afterCreateReport(closeDialogFn?: () => void): void {
    closeDialogFn?.();
  }

  private afterErrorCreateReport(closeDialogFn?: () => void): void {
    closeDialogFn?.();
    this.alertService.closeAlert();
  }

  public init(): void {
    this.getBanks();
  }

  public getPayinDetails(transactionId: string): void {
    this.apiHub$.getPayinsDetails$.send({
      urlOptions: { params: { transactionId } },
      connect: {
        next: (payload: IPayinDetails) => this.afterGetPayinDetails(payload),
      },
    });
  }

  private afterGetPayinDetails(payload: IPayinDetails): void {
    this.store.payinDetails.set(payload);
  }
}
