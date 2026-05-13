import { Pipe, PipeTransform } from '@angular/core';
import { Store, useStore } from '@ngmd/utils/store';
import { TBank } from '@pages/payins/interfaces';
import { PayinsStore } from '@pages/payins/store';

@Pipe({
  name: 'bankIcon',
})
export class BankIconPipe implements PipeTransform {
  private payinsStore: Store<PayinsStore> = useStore(PayinsStore);

  transform(bankId: string): string {
    const bank: TBank = this.payinsStore.banks()?.find(b => b.bankId === bankId);

    return bank?.iconId ?? '';
  }
}
