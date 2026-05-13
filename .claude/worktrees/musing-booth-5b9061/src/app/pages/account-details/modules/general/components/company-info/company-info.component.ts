import { ChangeDetectionStrategy, Component, computed, inject, Signal } from '@angular/core';
import { CountriesFeatureService, ICountry } from '@features/countries';
import { Store, useStore } from '@ngmd/utils/store';
import { ICompanyInformation } from '@pages/account-details/interfaces';
import { AccountDetailsStore } from '@pages/account-details/store';

import { CompanyInfoImports } from './imports';

@Component({
  selector: 'ng-company-info',
  imports: CompanyInfoImports,
  templateUrl: './company-info.component.html',
  styleUrls: ['./company-info.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompanyInfoComponent {
  // * Injections
  private countriesFeatureService: CountriesFeatureService = inject(CountriesFeatureService);
  // * Store
  private accountDetailsStore: Store<AccountDetailsStore> = useStore(AccountDetailsStore);

  // * Props
  protected companyInfo: Signal<ICompanyInformation> = computed(
    () => this.accountDetailsStore.accountDetails()?.companyInformation,
  );

  // * Computed
  protected countryName: Signal<string> = computed(() => {
    const countryCode: string = this.companyInfo()?.countryOfIncorporation;

    const country: ICountry = this.countriesFeatureService.getCountryByCountryCode(countryCode);

    return country?.country || undefined;
  });
}
