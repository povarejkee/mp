import { ChangeDetectionStrategy, Component, computed, Signal } from '@angular/core';
import { NotificationComponent } from '@front/kit/notification';
import { getDataFromDB } from '@ngmd/utils/db';
import { Store, useStore } from '@ngmd/utils/store';

import { FasterPaymentsDB } from '../../db';
import { IFasterPayments } from '../../interfaces';
import { FasterPaymentsStore } from '../../store';
import { TFasterPaymentsData, TFasterPaymentsInfoDataMapper } from '../../types';

@Component({
  selector: 'ng-faster-payments-info',
  templateUrl: './faster-payments-info.component.html',
  styleUrls: ['./faster-payments-info.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NotificationComponent],
})
export class FasterPaymentsInfoComponent {
  private store: Store<FasterPaymentsStore> = useStore(FasterPaymentsStore);

  protected data: Signal<TFasterPaymentsData[]> = computed(() => {
    const fasterPaymentsData: IFasterPayments['data'] = this.store.fasterPayments()?.data;

    if (!fasterPaymentsData) {
      return null;
    }

    const mappers: Record<keyof IFasterPayments['data'], TFasterPaymentsInfoDataMapper> =
      getDataFromDB(FasterPaymentsDB, ['data']);

    return Object.keys(mappers).reduce<TFasterPaymentsData[]>(
      (acc: TFasterPaymentsData[], key: string) => {
        acc.push({
          title: mappers[key].title,
          description: mappers[key].description,
          value: mappers[key].valueMapper(fasterPaymentsData[key]),
        });

        return acc;
      },
      [],
    );
  });
}
