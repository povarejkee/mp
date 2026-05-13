import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  output,
  OutputEmitterRef,
  Signal,
} from '@angular/core';
import { TColumnData } from '@front/table';
import { getDataFromDB } from '@ngmd/utils/db';
import { useApiHub } from '@ngmd/utils/http';
import { State, useState } from '@ngmd/utils/state';
import { Store, useStore } from '@ngmd/utils/store';
import { ReportsApiHub } from '@pages/reports/api';

import { ReportsDB } from '../../db';
import { ReportsService } from '../../services';
import { ReportsState } from '../../state';
import { ReportsStore } from '../../store';
import { ReportsTableImports } from './imports';

@Component({
  selector: 'ng-reports-table',
  imports: ReportsTableImports,
  templateUrl: './reports-table.component.html',
  styleUrl: './reports-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportsTableComponent {
  // * Injections
  protected service: ReportsService = inject(ReportsService);

  // * Outputs
  public scrollDown: OutputEmitterRef<void> = output();

  // * API
  private apiHub$: ReportsApiHub = useApiHub(ReportsApiHub);

  // * Store
  protected store: Store<ReportsStore> = useStore(ReportsStore);

  // * State
  protected state: State<ReportsState> = useState(ReportsState);

  // * Props
  protected columnData: TColumnData[] = getDataFromDB(ReportsDB, ['columnData']);

  // * Computed
  protected isTableLoading: Signal<boolean> = computed(() => {
    return (
      !this.store.reports() ||
      (this.apiHub$.reports$.loading() && !this.store.reports().continuationToken)
    );
  });

  // * Methods
  protected downloadReport(reportId: string): void {
    this.service.downloadReport(reportId);
  }

  protected deleteReport(reportId: string): void {
    this.state.showDeleteReportDialog.set(true);
    this.state.deleteReportId.set(reportId);
  }

  protected thresholdReached(isThresholdReached: boolean): void {
    this.state.isThresholdReached.set(isThresholdReached);
  }
}
