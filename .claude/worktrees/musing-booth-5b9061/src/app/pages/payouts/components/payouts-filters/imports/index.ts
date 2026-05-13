import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { AutoFormErrorDirective } from '@core/directives/auto-form-error.directive';
import { ChipGroupComponent } from '@core/modules/form/components/chip-group/chip-group-component';
import { ControlChipComponent } from '@core/modules/form/components/chip-group/components/control-chip/control-chip.component';
import { FindByComponent } from '@core/modules/form/components/find-by/find-by.component';
import { FormDateRangePickerComponent } from '@front/form/form-date-picker';
import { FormInputComponent } from '@front/form/form-input';
import { FormSelectComponent } from '@front/form/form-select';
import { ChipComponent } from '@front/kit/chip';
import { StatusComponent } from '@front/kit/status';
import { EqualPipe } from '@ngmd/utils/pipes';

export const PayoutsFiltersImports: Type<unknown>[] = [
  // * Angular
  ReactiveFormsModule,

  // * @front/kit
  ChipComponent,
  FormSelectComponent,
  FormInputComponent,
  FormDateRangePickerComponent,
  StatusComponent,

  // * @ngmd/utils
  EqualPipe,

  // * App
  ChipGroupComponent,
  ControlChipComponent,
  FindByComponent,
  AutoFormErrorDirective,
];
