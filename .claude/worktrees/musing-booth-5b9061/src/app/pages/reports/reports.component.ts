import {
  ChangeDetectionStrategy,
  Component,
  effect,
  EffectRef,
  inject,
  OnInit,
  Signal,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { PortalModalService } from '@core/services/portal-modal.service';
import { ModalService, TModalConfigInput, TModalRef } from '@front/kit/modal';
import { getDataFromDB } from '@ngmd/utils/db';
import { useApiHub } from '@ngmd/utils/http';
import { State, useState } from '@ngmd/utils/state';
import { Store, useStore } from '@ngmd/utils/store';

import { ReportsApiHub } from './api';
import { ReportsDB } from './db';
import { ReportsImports, ReportsProviders } from './imports';
import { ReportsService } from './services';
import { ReportsState } from './state';
import { ReportsStore } from './store';

@Component({
  selector: 'ng-reports',
  imports: ReportsImports,
  providers: ReportsProviders,
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportsComponent implements OnInit {
  protected service: ReportsService = inject(ReportsService);
  private modalService: ModalService = inject(ModalService);
  protected modalPortalService: PortalModalService = inject(PortalModalService);
  protected apiHub$: ReportsApiHub = useApiHub(ReportsApiHub);
  protected store: Store<ReportsStore> = useStore(ReportsStore);
  protected state: State<ReportsState> = useState(ReportsState);

  private deleteDialogTpl: Signal<TemplateRef<unknown>> = viewChild('deleteDialogTpl');
  private deleteDialogConfig: TModalConfigInput = getDataFromDB(ReportsDB, [
    'deleteDialogConfig',
  ]);

  private trackDialogsState: EffectRef = effect(() => {
    if (!this.state.showDeleteReportDialog()) return;

    this.openModal(this.deleteDialogTpl(), this.deleteDialogConfig);
    this.state.showDeleteReportDialog.set(false);
  });

  ngOnInit(): void {
    this.service.getReports();
  }

  protected onScrollDown(): void {
    if (this.store.reports().continuationToken) {
      this.service.getReports(this.store.reports().continuationToken);
    }
  }

  protected showMore(): void {
    const isReportsMoreLoading: boolean = this.service.isMoreLoading();
    const continuationToken: string = this.store.reports()?.continuationToken;
    const isShowMore: boolean = true;

    if (continuationToken && !isReportsMoreLoading) {
      this.service.getReports(continuationToken, isShowMore);
    }
  }

  protected deleteReport(): void {
    this.service.deleteReport(this.state.deleteReportId());
  }

  private openModal(template: TemplateRef<unknown>, options: TModalConfigInput): void {
    const ref: TModalRef = this.modalService.show({ template }, options);

    this.modalPortalService.setModalRef(ref);
  }
}
