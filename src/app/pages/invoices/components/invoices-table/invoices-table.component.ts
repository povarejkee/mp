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

import { InvoicesApiHub } from '../../api';
import { InvoicesDB } from '../../db';
import { Invoice } from '../../interfaces';
import { InvoicesService } from '../../services';
import { InvoicesState } from '../../state';
import { InvoicesStore } from '../../store';
import { InvoicesTableImports } from './imports';

@Component({
  selector: 'ng-invoices-table',
  imports: InvoicesTableImports,
  templateUrl: './invoices-table.component.html',
  styleUrl: './invoices-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InvoicesTableComponent {
  protected service: InvoicesService = inject(InvoicesService);
  private apiHub$: InvoicesApiHub = useApiHub(InvoicesApiHub);
  protected store: Store<InvoicesStore> = useStore(InvoicesStore);
  protected state: State<InvoicesState> = useState(InvoicesState);

  public scrollDown: OutputEmitterRef<void> = output();

  protected columnData: TColumnData[] = getDataFromDB(InvoicesDB, ['columnData']);

  protected isTableLoading: Signal<boolean> = computed(() => {
    return (
      !this.store.invoices() ||
      (this.apiHub$.invoices$.loading() && !this.store.invoices().continuationToken)
    );
  });

  protected downloadInvoice(invoice: Invoice): void {
    this.service.downloadInvoice(invoice);
  }

  protected thresholdReached(isThresholdReached: boolean): void {
    this.state.isThresholdReached.set(isThresholdReached);
  }
}
