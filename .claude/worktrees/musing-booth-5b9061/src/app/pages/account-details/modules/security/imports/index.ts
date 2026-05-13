import { Provider, Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormInputPasswordComponent } from '@core/components/form-input-password/form-input-password.component';
import { AutoFormErrorDirective } from '@core/directives/auto-form-error.directive';
import { ButtonComponent } from '@front/kit/button';
import { provideApiHub } from '@ngmd/utils/http';
import { provideState } from '@ngmd/utils/state';

import { SecurityApiHub } from '../api';
import { PasswordMessagesComponent } from '../components/password-messages/password-messages.component';
import { SecurityService } from '../services/security.service';
import { SecurityState } from '../state';

export const SecurityImports: Type<unknown>[] = [
  // * Angular
  ReactiveFormsModule,

  // * Custom libs
  ButtonComponent,

  // * App
  FormInputPasswordComponent,
  PasswordMessagesComponent,
  AutoFormErrorDirective,
];

export const SecurityProviders: Provider[] = [
  provideState(SecurityState),
  provideApiHub(SecurityApiHub),
  SecurityService,
];
