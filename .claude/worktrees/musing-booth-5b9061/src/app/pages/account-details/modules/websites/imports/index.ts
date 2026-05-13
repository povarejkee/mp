import { Provider, Type } from '@angular/core';
import { ButtonComponent } from '@front/kit/button';
import { TableBodyComponent, TableComponent } from '@front/table';
import { provideApiHub } from '@ngmd/utils/http';
import { provideState } from '@ngmd/utils/state';
import { provideStore } from '@ngmd/utils/store';
import { WebsitesState } from '@pages/account-details/modules/websites/state';

import { WebsitesApiHub } from '../api';
import { WebsiteInfoComponent } from '../components/website-info/website-info.component';
import { WebsitesTableComponent } from '../components/websites-table/websites-table.component';
import { WebsitesService } from '../services';
import { WebsitesStore } from '../store';

export const WebsitesImports: Type<unknown>[] = [
  WebsitesTableComponent,
  WebsiteInfoComponent,
  ButtonComponent,
];

export const WebsitesProviders: Provider[] = [
  provideStore(WebsitesStore),
  provideApiHub(WebsitesApiHub),
  provideState(WebsitesState),
  WebsitesService,
];
