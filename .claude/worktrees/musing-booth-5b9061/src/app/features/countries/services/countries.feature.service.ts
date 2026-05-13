import { Injectable } from '@angular/core';
import { Store, useStore } from '@ngmd/utils/store';
import type { CountryCode } from 'libphonenumber-js';
import { getCountries, getCountryCallingCode } from 'libphonenumber-js';

import { ICountry } from '../interfaces';
import { CountriesFeatureStore } from '../store';

const bannedCountries: string[] = [
  'af',
  'bi',
  'by',
  'cm',
  'cf',
  'cd',
  'ps',
  'cu',
  'gw',
  'ht',
  'ir',
  'iq',
  'lb',
  'ly',
  'ml',
  'mz',
  'mm',
  'ng',
  'kp',
  'ph',
  'ru',
  'so',
  'ss',
  'sy',
  'tz',
  'ct',
  've',
  'vn',
  'ps',
  'ye',
];

@Injectable()
export class CountriesFeatureService {
  private store: Store<CountriesFeatureStore> = useStore(CountriesFeatureStore);

  private regionNames: Intl.DisplayNames = new Intl.DisplayNames(['en'], { type: 'region' });

  public getCountries(): void {
    if (this.store.countries()?.length > 0) {
      return;
    }

    const countryCodes: string[] = getCountries();
    const filteredCodes: string[] = countryCodes.filter(
      (code) => !bannedCountries.includes(code.toLowerCase()),
    );

    const countries: ICountry[] = [
      ...filteredCodes.map((code) => ({
        countryCode: code,
        country: this.regionNames.of(code),
        phoneCode: getCountryCallingCode(code as CountryCode),
      })),
      {
        country: 'Pitcairn Islands',
        countryCode: 'PN',
        phoneCode: '64',
        validationCountryCode: 'NZ',
      },
    ].sort((a, b) => a.country.localeCompare(b.country, 'en', { sensitivity: 'base' }));

    this.store.countries.set(countries);
  }

  public getCountryByCountryCode(countryCode: string): ICountry | null {
    if (!countryCode) {
      return null;
    }

    const countries: ICountry[] = this.store.countries();

    const country: ICountry = countries.find((c) => {
      return c.countryCode.toLowerCase() === countryCode.toLowerCase();
    });

    return country;
  }
}
