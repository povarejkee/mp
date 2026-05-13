import { Provider } from '@angular/core';
import { provideStore } from '@ngmd/utils/store';

import { CountriesFeatureService } from '../services/countries.feature.service';
import { CountriesFeatureStore } from '../store';

export function provideCountriesFeature(): Provider[] {
  return [provideStore(CountriesFeatureStore), CountriesFeatureService];
}
