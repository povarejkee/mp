import { ChangeDetectionStrategy, Component, computed, Signal } from '@angular/core';
import { TDetailItem } from '@core/components/details-list/types';
import { getDataFromDB } from '@ngmd/utils/db';
import { useApiHub } from '@ngmd/utils/http';
import { Store, useStore } from '@ngmd/utils/store';
import { PayinsApiHub } from '@pages/payins/api';
import { PayinsDB } from '@pages/payins/db';
import { EnPayinStatus } from '@pages/payins/enums';
import { IPayinDetails } from '@pages/payins/interfaces';
import { PayinsStore } from '@pages/payins/store';
import { TPayinStatus } from '@pages/payins/types';

import { PayinsDetailsDB } from './db';
import { PayinsDetailsImports } from './imports';

@Component({
  selector: 'ng-payins-details',
  imports: PayinsDetailsImports,
  templateUrl: './payins-details.html',
  styleUrl: './payins-details.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PayinsDetailsComponent {
  protected apiHub$: PayinsApiHub = useApiHub(PayinsApiHub);
  private store: Store<PayinsStore> = useStore(PayinsStore);

  protected details: TDetailItem[] = getDataFromDB(PayinsDetailsDB, ['details']);
  protected customer: TDetailItem[] = getDataFromDB(PayinsDetailsDB, ['customer']);
  protected status: TPayinStatus = getDataFromDB(PayinsDB, ['status']);

  protected selectedPayin: Signal<IPayinDetails> = computed(() => this.store.payinDetails());

  protected filteredDetails: Signal<TDetailItem[]> = computed(() => {
    if (!this.selectedPayin()) {
      return this.details;
    }

    if (this.selectedPayin().payment.status === EnPayinStatus.FAILED) {
      return this.details;
    }

    return this.details.filter(detail => detail.field !== 'declineReason');
  });
}
