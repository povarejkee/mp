import { HttpContext, HttpParams, HttpResponse } from '@angular/common/http';
import { computed, inject, Injectable, Signal } from '@angular/core';
import { DownloadService } from '@core/services/download.service';
import { PortalAlertService } from '@core/services/portal-alert.service';
import { SHOW_ERROR_ALERT } from '@core/tokens/http-context.token';
import { excludeEmptyProps } from '@ngmd/utils/handlers';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { Store, useStore } from '@ngmd/utils/store';

import { InvoicesApiHub } from '../api';
import { Invoice, Invoices } from '../interfaces';
import { InvoicesStore } from '../store';
import { TInvoicesQueryParams } from '../types';

@Injectable()
export class InvoicesService {
  private apiHub$: ApiHub<InvoicesApiHub> = useApiHub(InvoicesApiHub);
  private store: Store<InvoicesStore> = useStore(InvoicesStore);
  private alertService: PortalAlertService = inject(PortalAlertService);
  private downloadService: DownloadService = inject(DownloadService);

  public isMoreLoading: Signal<boolean> = computed(() => {
    return this.apiHub$.invoices$.loading() && Boolean(this.store.invoices()?.continuationToken);
  });

  public getInvoices(continuationToken?: string, isShowMore?: boolean): void {
    const queryParams: TInvoicesQueryParams = {};

    if (continuationToken) queryParams.continuationToken = continuationToken;

    this.apiHub$.invoices$.send({
      httpOptions: {
        params: new HttpParams({
          fromObject: excludeEmptyProps(queryParams),
        }),
        context: new HttpContext().set(SHOW_ERROR_ALERT, isShowMore),
      },
      connect: {
        next: (payload: Invoices) => this.afterGetInvoices(payload, continuationToken),
      },
    });
  }

  private afterGetInvoices(payload: Invoices, continuationToken: string): void {
    if (continuationToken) {
      this.store.invoices.update((data: Invoices) => {
        return {
          list: [...data.list, ...payload.list],
          continuationToken: payload.continuationToken,
        };
      });
    } else {
      this.store.invoices.set(payload);
    }
  }

  public downloadInvoice(invoice: Invoice): void {
    this.apiHub$.downloadInvoice$.send({
      urlOptions: { params: { downloadUrl: invoice.downloadUrl } },
      httpOptions: { responseType: 'blob', observe: 'response' },
      connect: {
        next: (response: HttpResponse<Blob>) => this.afterDownloadInvoice(response, invoice),
      },
    });
  }

  private afterDownloadInvoice(response: HttpResponse<Blob>, invoice: Invoice): void {
    this.downloadService.downloadCsv(response, invoice.documentName);
    this.alertService.showSuccess({ text: 'File downloaded' });
  }
}
