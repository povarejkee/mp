import { Provider, Type } from '@angular/core';
import { provideApiHub } from '@ngmd/utils/http';
import { provideState } from '@ngmd/utils/state';

import { GeneralApiHub } from '../api';
import { CompanyInfoComponent } from '../components/company-info/company-info.component';
import { ContactInfoComponent } from '../components/contact-info/contact-info.component';
import { GeneralService } from '../services/general.service';
import { GeneralState } from '../state';

export const GeneralImports: Type<unknown>[] = [
  ContactInfoComponent,
  CompanyInfoComponent,
] as const;

export const GeneralProviders: Provider[] = [
  provideState(GeneralState),
  provideApiHub(GeneralApiHub),
  GeneralService,
] as const;
