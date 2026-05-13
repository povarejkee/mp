import { NgTemplateOutlet } from '@angular/common';
import { Provider, Type } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PortalModalService } from '@core/services/portal-modal.service';
import { FormInputComponent } from '@front/form/form-input';
import { ButtonComponent } from '@front/kit/button';
import { IconComponent } from '@front/kit/icon';
import { NotificationComponent } from '@front/kit/notification';
import { TooltipDirective } from '@front/kit/tooltip';
import { CopyDirective } from '@ngmd/utils/directives';
import { provideApiHub } from '@ngmd/utils/http';
import { provideStore } from '@ngmd/utils/store';

import { CredentialsApiHub } from '../api';
import { SigningKeyMaskPipe } from '../pipes/signing-key-mask.pipe';
import { CredentialsService } from '../services/credentials.service';
import { CredentialsStore } from '../store';

export const CredentialsImports: Type<unknown>[] = [
  // * Angular
  FormsModule,
  ReactiveFormsModule,
  NgTemplateOutlet,

  // * @ngmd/utils
  CopyDirective,

  // * @front/kit
  IconComponent,
  NotificationComponent,
  ButtonComponent,
  TooltipDirective,

  // * @front/form
  FormInputComponent,

  // * App
  SigningKeyMaskPipe,
];

export const CredentialsProviders: Provider[] = [
  provideStore(CredentialsStore),
  provideApiHub(CredentialsApiHub),
  CredentialsService,
  PortalModalService,
];
