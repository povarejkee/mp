import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  output,
  OutputEmitterRef,
  Signal,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TColumnData, TFilter } from '@front/table';
import { getDataFromDB } from '@ngmd/utils/db';
import { useApiHub } from '@ngmd/utils/http';
import { State, useState } from '@ngmd/utils/state';
import { Store, useStore } from '@ngmd/utils/store';

import { PayoutsApiHub } from '../../api';
import { PayoutsDB } from '../../db';
import { TPayout } from '../../interfaces';
import { PayoutsQueryStateService } from '../../services/payouts-query-state.service';
import { PayoutsState } from '../../state';
import { PayoutsStore } from '../../store';
import { TStatus } from '../../types';
import { PayoutsTableImports } from './imports';

@Component({
  selector: 'ng-payouts-table',
  imports: PayoutsTableImports,
  templateUrl: './payouts-table.component.html',
  styleUrl: './payouts-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PayoutsTableComponent {
  public rowSelect: OutputEmitterRef<TPayout> = output();
  public scrollDown: OutputEmitterRef<void> = output();

  protected queryStateService: PayoutsQueryStateService = inject(PayoutsQueryStateService);
  protected apiHub$: PayoutsApiHub = useApiHub(PayoutsApiHub);
  protected store: Store<PayoutsStore> = useStore(PayoutsStore);
  protected state: State<PayoutsState> = useState(PayoutsState);
  protected route: ActivatedRoute = inject(ActivatedRoute);

  protected status: TStatus = getDataFromDB(PayoutsDB, ['status']);
  protected filters: TFilter[] = [];
  protected columnData: TColumnData[] = getDataFromDB(PayoutsDB, ['columnData']);

  protected isTableLoading: Signal<boolean> = computed(() => {
    return !this.store.payouts() || this.state.isLoading();
  });

  protected getColumnData: Signal<TColumnData[]> = computed(() => {
    if (this.store.payouts()?.payouts?.length === 0 || this.isTableLoading()) {
      return this.columnData.slice(0, 5);
    }

    return this.columnData;
  });

  protected thresholdReached(isThresholdReached: boolean): void {
    this.state.isThresholdReached.set(isThresholdReached);
  }
}
