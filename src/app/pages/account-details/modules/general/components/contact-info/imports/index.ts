import { Provider, Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { AutoFormErrorDirective } from '@core/directives/auto-form-error.directive';
import { PhoneFlagDirective } from '@core/directives/phone-flag.directive';
import { SrcPipe } from '@core/pipes/src.pipe';
import { PortalModalService } from '@core/services/portal-modal.service';
import { provideFormErrorsStrategy } from '@front/form/common';
import { FormInputComponent } from '@front/form/form-input';
import { FormSelectComponent, SelectOptionItemComponent } from '@front/form/form-select';
import { ButtonComponent } from '@front/kit/button';
import { IconComponent } from '@front/kit/icon';
import { PictureComponent } from '@front/kit/picture';
import { TooltipDirective } from '@front/kit/tooltip';

import { GetFirstPipe } from '../../../pipes/get-first.pipe';

export const ContactInfoImports: Type<unknown>[] = [
  ReactiveFormsModule,
  SrcPipe,
  GetFirstPipe,

  ButtonComponent,
  IconComponent,
  FormInputComponent,
  TooltipDirective,
  FormSelectComponent,
  SelectOptionItemComponent,
  PictureComponent,
  PhoneFlagDirective,
  AutoFormErrorDirective,
] as const;

export const ContactInfoProviders: Provider[] = [
  PortalModalService,
  provideFormErrorsStrategy(ctrl => ctrl.invalid && ctrl.touched),
] as const;
