import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnInit,
  Signal,
} from '@angular/core';
import { CountriesFeatureService } from '@features/countries';
import { ISelectOption } from '@front/form/form-select';
import { Dates } from '@front/kit/calendar';
import { MaskitoOptions } from '@maskito/core';
import { getDataFromDB } from '@ngmd/utils/db';
import { excludeEmptyProps } from '@ngmd/utils/handlers';
import { ISimple } from '@ngmd/utils/interfaces';
import { Store, useStore } from '@ngmd/utils/store';
import { TBank } from '@pages/payins/interfaces';
import { PayinsFiltersService } from '@pages/payins/services/payins-filters.service';
import { PayinsStore } from '@pages/payins/store';
import { TPayinsFiltersOptions } from '@pages/payins/types';

import { PayinsDB } from '../../db';
import { FiltersDrawerImports } from './imports';

@Component({
  selector: 'ng-payins-filters-drawer',
  imports: FiltersDrawerImports,
  templateUrl: './payins-filters-drawer.component.html',
  styleUrl: './payins-filters-drawer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PayinsFiltersDrawerComponent implements OnInit {
  private payinsStore: Store<PayinsStore> = useStore(PayinsStore);
  protected formService: PayinsFiltersService = inject(PayinsFiltersService);

  protected readonly filters: Partial<TPayinsFiltersOptions> = getDataFromDB(PayinsDB, [
    'filters',
  ]);
  protected maskito: ISimple<MaskitoOptions> = getDataFromDB(PayinsDB, ['maskitoOptions']);
  protected errorPathMap: ISimple<string> = getDataFromDB(PayinsDB, ['errorPathMap']);

  protected readonly maxDate: Signal<Date> = computed((): Date => Dates.now());

  private countriesFeatureService: CountriesFeatureService = inject(CountriesFeatureService);

  protected banksItems: Signal<ISelectOption[]> = computed(
    () =>
      this.payinsStore
        .banks()
        ?.filter((bank: TBank) => Boolean(bank.name))
        .map((bank: TBank) => {
          const country: string =
            bank.countryCode &&
            this.countriesFeatureService.getCountryByCountryCode(bank.countryCode)?.country;

          return excludeEmptyProps({
            ...bank,
            icon: bank.iconId,
            country,
          }) as ISelectOption;
        }) ?? [],
  );

  ngOnInit(): void {
    this.countriesFeatureService.getCountries();
  }
}
