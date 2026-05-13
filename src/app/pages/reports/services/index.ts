import { HttpContext, HttpResponse } from '@angular/common/http';
import { computed, inject, Injectable, Signal } from '@angular/core';
import { DownloadService } from '@core/services/download.service';
import { PortalAlertService } from '@core/services/portal-alert.service';
import { PortalModalService } from '@core/services/portal-modal.service';
import { SHOW_ERROR_ALERT } from '@core/tokens/http-context.token';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { Store, useStore } from '@ngmd/utils/store';

import { ReportsApiHub } from '../api';
import { IReports } from '../interfaces';
import { ReportsStore } from '../store';
import { TReportsQueryParams } from '../types';

@Injectable()
export class ReportsService {
  private apiHub$: ApiHub<ReportsApiHub> = useApiHub(ReportsApiHub);
  protected store: Store<ReportsStore> = useStore(ReportsStore);
  private alertService: PortalAlertService = inject(PortalAlertService);
  private downloadService: DownloadService = inject(DownloadService);
  private modalPortalService: PortalModalService = inject(PortalModalService);

  public isMoreLoading: Signal<boolean> = computed(() => {
    return this.apiHub$.reports$.loading() && Boolean(this.store.reports()?.continuationToken);
  });

  public getReports(continuationToken?: string, isShowMore?: boolean): void {
    const queryParams: TReportsQueryParams = {};
    if (continuationToken) queryParams.continuationToken = continuationToken;

    this.apiHub$.reports$.send({
      urlOptions: {
        query: queryParams,
      },
      httpOptions: {
        context: new HttpContext().set(SHOW_ERROR_ALERT, isShowMore),
      },
      connect: {
        next: (payload: IReports) => this.afterGetReports(payload, continuationToken),
      },
    });
  }

  private afterGetReports(payload: IReports, continuationToken: string): void {
    if (continuationToken) {
      this.store.reports.update((data: IReports) => {
        return {
          reports: [...data.reports, ...payload.reports],
          continuationToken: payload.continuationToken,
        };
      });
    } else {
      this.store.reports.set(payload);
    }
  }

  public downloadReport(reportId: string): void {
    this.apiHub$.downloadReport$.send({
      urlOptions: { params: { reportId } },
      httpOptions: { responseType: 'blob', observe: 'response' },
      connect: {
        next: (response: HttpResponse<Blob>) => this.afterDownloadReport(response),
      },
    });
  }

  private afterDownloadReport(response: HttpResponse<Blob>): void {
    this.downloadService.downloadCsv(response);

    this.alertService.showSuccess({ text: 'Report downloaded' });
  }

  public deleteReport(reportId: string): void {
    this.apiHub$.deleteReport$.send({
      urlOptions: { params: { reportId } },
      connect: {
        next: () => this.afterDeleteReport(reportId),
      },
    });
  }

  private afterDeleteReport(reportId: string): void {
    this.modalPortalService.closeModal();
    this.alertService.showSuccess({ text: 'Report deleted' });

    this.store.reports.update((data: IReports) => {
      return {
        ...data,
        reports: data.reports.filter(report => report.reportId !== reportId),
      };
    });
  }
}
