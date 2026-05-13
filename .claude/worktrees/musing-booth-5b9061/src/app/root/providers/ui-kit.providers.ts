import { EnvironmentProviders, inject, makeEnvironmentProviders } from '@angular/core';
import { FontLoaderService, withKitCdn, withKitFonts } from '@front/core';
import { InitializeState } from '@ngmd/utils/initializer';

export function provideUiKit(): EnvironmentProviders {
  return makeEnvironmentProviders([
    withKitFonts(['Inter', 'Geist']),
    FontLoaderService,
    withKitCdn(() => inject(InitializeState).config()?.CDN_HOST),
  ]);
}
