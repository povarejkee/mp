import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  InputSignal,
  Signal,
} from '@angular/core';
import { Store, useStore } from '@ngmd/utils/store';
import { TBank, TPayin } from '@pages/payins/interfaces';
import { PayinsStore } from '@pages/payins/store';

import { BankCellImports } from './imports';

@Component({
  selector: 'ng-bank-cell',
  imports: BankCellImports,
  templateUrl: './bank-cell.component.html',
  styleUrl: './bank-cell.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BankCellComponent {
  public rowData: InputSignal<TPayin> = input();

  protected payinsStore: Store<PayinsStore> = useStore(PayinsStore);

  protected bank: Signal<TBank> = computed(() => {
    return this.payinsStore.banks().find(bank => bank.bankId === this.rowData()?.bankId);
  });
}
