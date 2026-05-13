import { HTTP_INTERCEPTORS } from '@angular/common/http';
import {
  EnvironmentProviders,
  inject,
  Injector,
  makeEnvironmentProviders,
  runInInjectionContext,
} from '@angular/core';
import { AuthClientConfig } from '@auth0/auth0-angular';
import { HttpErrorInterceptor } from '@core/interceptors/error.interceptor';
import { environment } from '@env';
import { IConfig } from '@env/config';
import { FontLoaderService } from '@front/core';
import { BrowserStorage, useBrowserStorage } from '@ngmd/utils/browser-storage';
import {
  InitializeHandler,
  InitializeState,
  provideUtilsInitializer,
  withInitializeHandler,
  withInitializeState,
} from '@ngmd/utils/initializer';
import {
  InterceptorDefaultConfig,
  provideUtilsInterceptor,
  withDefaultConfig,
} from '@ngmd/utils/interceptor';
import { TagsMap } from '@ngmd/utils/types';
import { IStorage } from '@pages/main/interfaces';
import { IEnvironmentConfig } from '@root/interfaces';
import { getEnvironmentFromHostname } from '@root/utils/environment.utils';

const apiDefaultUrlsFactory: () => InterceptorDefaultConfig = () => {
  const initializeState: InitializeState<IConfig> = inject(InitializeState);
  const browserStorage: BrowserStorage<IStorage> = useBrowserStorage();
  const isTestEnvironment: boolean = browserStorage.get('isTestEnvironment', {
    storage: 'sessionStorage',
  });
  const { API_HOST, API_TEST_HOST }: IConfig = initializeState.config();

  return {
    API_HOST: isTestEnvironment ? API_TEST_HOST : API_HOST,
    API_TAG: '@',
  };
};

function initializeFactoryHandler(envConfig: IEnvironmentConfig): InitializeHandler<IConfig> {
  const authConfig: AuthClientConfig = inject(AuthClientConfig);
  const injector = inject(Injector);
  const initializeState: InitializeState<IConfig> = inject(InitializeState);

  return (): void => {
    const { env, domain }: IEnvironmentConfig = envConfig;
    const envDomain: string = env ? `${env}.${domain}` : domain;
    const testDomain: string = environment.TEST_DOMAIN || domain;
    const { API_SUB_DOMAIN }: IConfig = initializeState.config();

    initializeState.config.set({
      ...initializeState.config(),
      API_HOST: `https://${API_SUB_DOMAIN}.${envDomain}/api`,
      API_TEST_HOST: `https://portal-api.${testDomain}/api`,
      CDN_HOST: `https://static.${domain}`,
      WS_HOST: `https://${API_SUB_DOMAIN}.${envDomain}`,
    });

    const config: IConfig = initializeState.config();

    authConfig.set({
      domain: config.OAUTH2_DOMAIN,
      clientId: config.OAUTH2_CLIENT_ID,
      authorizationParams: {
        // eslint-disable-next-line
        redirect_uri: window.location.origin,
        audience: config.OAUTH2_AUDIENCE,
        scope: 'offline_access email',
      },
      cacheLocation: 'localstorage',
      useRefreshTokens: true,
      useRefreshTokensFallback: false,
      httpInterceptor: {
        allowedList: [`${config.API_HOST}/*`, `${config.API_TEST_HOST}/*`],
      },
    });

    runInInjectionContext(injector, () => {
      inject(FontLoaderService);
    });
  };
}

export function provideUtilsApi(): EnvironmentProviders {
  const envConfig: IEnvironmentConfig = getEnvironmentFromHostname();
  const { env, domain }: IEnvironmentConfig = envConfig;
  const tags: TagsMap = env ? { env, domain } : { domain };

  return makeEnvironmentProviders([
    provideUtilsInitializer(
      environment,
      withInitializeState({ tags }),
      withInitializeHandler(() => initializeFactoryHandler(envConfig)),
    ),
    provideUtilsInterceptor(withDefaultConfig(apiDefaultUrlsFactory)),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpErrorInterceptor,
      multi: true,
    },
  ]);
}
