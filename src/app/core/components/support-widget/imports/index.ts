import { Provider, Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { AutoFormErrorDirective } from '@core/directives/auto-form-error.directive';
import { SrcPipe } from '@core/pipes/src.pipe';
import { PortalModalService } from '@core/services/portal-modal.service';
import { FormSelectComponent } from '@front/form/form-select';
import { FormTextareaComponent } from '@front/form/form-textarea';
import { ButtonComponent } from '@front/kit/button';
import { DropdownDirective } from '@front/kit/dropdown';
import { provideApiHub } from '@ngmd/utils/http';
import { provideState } from '@ngmd/utils/state';

import { SupportApiHub } from '../api';
import { SupportWidgetService } from '../services';
import { SupportWidgetState } from '../state';

export const SupportWidgetImports: Type<unknown>[] = [
  // * Angular
  ReactiveFormsModule,

  // * Custom libs
  ButtonComponent,
  DropdownDirective,
  FormTextareaComponent,
  FormSelectComponent,

  // * App
  SrcPipe,
  AutoFormErrorDirective,
];

export const SupportWidgetProviders: Provider[] = [
  provideApiHub(SupportApiHub),
  provideState(SupportWidgetState),
  SupportWidgetService,
  PortalModalService,
];
