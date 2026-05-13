import { Type } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormErrorMessageComponent } from '@front/form/form-error-message';
import { FormHintComponent } from '@front/form/form-hint';
import { FormInputComponent } from '@front/form/form-input';
import { IconComponent } from '@front/kit/icon';
import { TooltipDirective } from '@front/kit/tooltip';

export const FormInputPasswordImports: Type<unknown>[] = [
  // * Angular
  ReactiveFormsModule,
  FormsModule,

  // * Custom libs
  IconComponent,
  FormInputComponent,
  FormErrorMessageComponent,
  FormHintComponent,
  TooltipDirective,
] as const;
