import { provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { TranslateDB } from '@app-i18n';
import { authHttpInterceptorFn, provideAuth0 } from '@auth0/auth0-angular';
import { RootApiHub } from '@core/api';
import { provideCountriesFeature } from '@features/countries';
import { provideTranslate } from '@ngmd/translate';
import { provideBrowserStorage } from '@ngmd/utils/browser-storage';
import { provideRootApiHub } from '@ngmd/utils/http';
import { provideRootStore } from '@ngmd/utils/store';
import { provideWebsocket } from '@ngmd/websocket';
import { withSignalr } from '@ngmd/websocket/signalr';
import { authErrorInterceptor } from '@root/interceptors/auth-error.interceptor';
import { provideUtilsApi } from '@root/providers';
import { provideUiKit } from '@root/providers/ui-kit.providers';
import { AppAuthService } from '@root/services/app-auth.service';
import { RootStore } from '@store/root.store';

import { routes } from '../routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideHttpClient(
      withInterceptorsFromDi(),
      withInterceptors([authHttpInterceptorFn, authErrorInterceptor]),
    ),
    provideUtilsApi(),
    provideRouter(routes),
    provideRootStore(RootStore),
    provideRootApiHub(RootApiHub),
    provideBrowserStorage(),
    provideWebsocket(withSignalr()),
    provideAuth0(),
    provideUiKit(),
    provideTranslate(TranslateDB, {
      baseUrl: '/static/assets/i18n',
      defaultLang: 'en',
      fallbackLang: 'en',
      availableLangs: [
        'en',
      ],
    }),

    // * APP Features
    AppAuthService,
    provideCountriesFeature(),
  ],
};
