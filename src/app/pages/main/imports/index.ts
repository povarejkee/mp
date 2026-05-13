import { Provider, Type } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SupportWidgetComponent } from '@core/components/support-widget/support-widget.component';
import { TestEnvironmentBannerComponent } from '@core/components/test-environment-banner/test-environment-banner.component';
import { ScrollbarComponent, ScrollbarDirective } from '@front/kit/scrollbar';
import { provideApiHub } from '@ngmd/utils/http';
import { MainApiHub } from '@pages/main/api';
import { MainService } from '@pages/main/services/main.service';

import { MenuComponent } from '../components/menu/menu.component';

export const MainImports: Type<unknown>[] = [
  // * Angular
  RouterOutlet,

  // * Custom libs
  ScrollbarComponent,
  ScrollbarDirective,

  // * App
  MenuComponent,
  TestEnvironmentBannerComponent,
  SupportWidgetComponent,
];

export const MainProviders: Provider[] = [MainService, provideApiHub(MainApiHub)];
