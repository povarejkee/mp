import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { UnmaskDirective } from '@front/form/common';
import { FormInputComponent, NumberInputDirective } from '@front/form/form-input';
import { FormSelectComponent } from '@front/form/form-select';
import { MaskitoDirective } from '@maskito/angular';

export const FindByImports: Type<unknown>[] = [
  // * Angular
  ReactiveFormsModule,

  // * Libs
  MaskitoDirective,
  UnmaskDirective,

  // * App

  // * @front/form
  FormInputComponent,
  FormSelectComponent,
  NumberInputDirective,
];
