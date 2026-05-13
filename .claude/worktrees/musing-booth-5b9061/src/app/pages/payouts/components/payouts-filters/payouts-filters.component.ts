import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MaskitoOptions } from '@maskito/core';
import { getDataFromDB } from '@ngmd/utils/db';
import { useApiHub } from '@ngmd/utils/http';
import { ISimple } from '@ngmd/utils/interfaces';
import { PayoutsDB } from '@pages/payouts/db';
import { PayoutsFiltersService } from '@pages/payouts/services/payouts-filters.service';

import { PayoutsApiHub } from '../../api';
import { PayoutsFiltersImports } from './imports';

@Component({
  selector: 'ng-payouts-filters',
  imports: PayoutsFiltersImports,
  templateUrl: './payouts-filters.component.html',
  styleUrl: './payouts-filters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PayoutsFiltersComponent {
  protected formService: PayoutsFiltersService = inject(PayoutsFiltersService);
  protected apiHub$: PayoutsApiHub = useApiHub(PayoutsApiHub);

  protected maskito: ISimple<MaskitoOptions> = getDataFromDB(PayoutsDB, ['maskitoOptions']);
  protected errorPathMap: ISimple<string> = getDataFromDB(PayoutsDB, ['errorPathMap']);
  protected maxDate: Date = new Date();
}
