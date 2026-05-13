import { AsyncPipe } from '@angular/common';
import { Provider, Type } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { PortalModalService } from '@core/services/portal-modal.service';
import { TabComponent, TabsComponent } from '@front/kit/tabs';
import { provideApiHub } from '@ngmd/utils/http';
import { provideStore } from '@ngmd/utils/store';

import { AccountDetailsApiHub } from '../api';
import { AccountDetailsService } from '../services/account-details.service';
import { AccountDetailsStore } from '../store';

export const AccountDetailsImports: Type<unknown>[] = [
  // * Angular
  AsyncPipe,
  RouterOutlet,
  RouterLink,
  RouterLinkActive,

  // * Internal libs
  TabsComponent,
  TabComponent,
] as const;

export const AccountDetailsProviders: Provider[] = [
  provideStore(AccountDetailsStore),
  provideApiHub(AccountDetailsApiHub),
  AccountDetailsService,
  PortalModalService,
] as const;
