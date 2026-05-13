import { ChangeDetectionStrategy, Component, computed, Signal } from '@angular/core';
import { getDataFromDB } from '@ngmd/utils/db';
import { useApiHub } from '@ngmd/utils/http';

import { PayoutsApiHub } from '../../api';
import { IPayoutById } from '../../interfaces';
import { PayoutsDetailsDB } from './db';
import { PayoutDetailsImports } from './imports';
import { TPayoutDetails, TReversalDetails } from './types';

@Component({
  selector: 'ng-payout-details',
  imports: PayoutDetailsImports,
  templateUrl: './payout-details.component.html',
  styleUrl: './payout-details.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PayoutDetailsComponent {
  private apiHub$: PayoutsApiHub = useApiHub(PayoutsApiHub);

  protected payoutDetails: TPayoutDetails[] = getDataFromDB(PayoutsDetailsDB, ['payoutDetails']);
  protected reversalDetails: TReversalDetails[] = getDataFromDB(PayoutsDetailsDB, [
    'reversalDetails',
  ]);

  protected loading: Signal<boolean> = computed(() => {
    return this.apiHub$.payoutById$.loading();
  });

  protected payoutById: Signal<IPayoutById> = computed(() => {
    return this.apiHub$.payoutById$.value();
  });
}
