import { Provider, Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { AutoFormErrorDirective } from '@core/directives/auto-form-error.directive';
import { OverrideErrorStrategyService } from '@core/modules/form/services/override-error-strategy.service';
import { provideCustomValidationMessages } from '@front/form/common';
import { FormInputComponent } from '@front/form/form-input';
import { ButtonComponent } from '@front/kit/button';

export const AddWebsiteModalImports: Type<unknown>[] = [
  ReactiveFormsModule,
  ButtonComponent,
  FormInputComponent,
  AutoFormErrorDirective,
];

export const AddWebsiteModalProviders: Provider[] = [
  OverrideErrorStrategyService,
  provideCustomValidationMessages({
    alreadyExists: () => 'This website already exists.',
  }),
];
