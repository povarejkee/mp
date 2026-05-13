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
import { TColumnData } from '@front/table';
import { getDataFromDB } from '@ngmd/utils/db';
import { State, useState } from '@ngmd/utils/state';
import { Store, useStore } from '@ngmd/utils/store';
import { PayinsDB } from '@pages/payins/db';
import { TPayin } from '@pages/payins/interfaces';
import { PayinsService } from '@pages/payins/services/payins.service';
import { PayinsState } from '@pages/payins/state/payins.state';
import { PayinsStore } from '@pages/payins/store';
import { TPayinStatus, TPayinTypeAppearance } from '@pages/payins/types';

import { PayinsTableImports } from './imports';

@Component({
  selector: 'ng-payins-table',
  imports: PayinsTableImports,
  templateUrl: './payins-table.component.html',
  styleUrl: './payins-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PayinsTableComponent {
  // * Injections
  protected route: ActivatedRoute = inject(ActivatedRoute);
  protected service: PayinsService = inject(PayinsService);

  // * Store
  protected store: Store<PayinsStore> = useStore(PayinsStore);

  // * Store
  protected state: State<PayinsState> = useState(PayinsState);

  // * Outputs
  public rowSelect: OutputEmitterRef<TPayin> = output();
  public scrollDown: OutputEmitterRef<void> = output();

  // * Props
  protected columnData: TColumnData[] = getDataFromDB(PayinsDB, ['columnData']);
  protected status: TPayinStatus = getDataFromDB(PayinsDB, ['status']);
  protected typeAppearance: TPayinTypeAppearance = getDataFromDB(PayinsDB, ['typeAppearance']);

  // * Computed
  protected isTableLoading: Signal<boolean> = computed(() => {
    return !this.store.payins()?.payins || this.state.isPayinsLoading() || !this.store.banks();
  });

  protected getColumnData: Signal<TColumnData[]> = computed(() => {
    if (this.store.payins()?.payins?.length === 0 || this.isTableLoading()) {
      return this.columnData.slice(0, 5);
    }

    return this.columnData;
  });

  protected thresholdReached(isThresholdReached: boolean): void {
    this.state.isThresholdReached.set(isThresholdReached);
  }
}
