import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { AutoFormErrorDirective } from '@core/directives/auto-form-error.directive';
import { ChipGroupComponent } from '@core/modules/form/components/chip-group/chip-group-component';
import { ControlChipComponent } from '@core/modules/form/components/chip-group/components/control-chip/control-chip.component';
import { FindByComponent } from '@core/modules/form/components/find-by/find-by.component';
import { SrcPipe } from '@core/pipes/src.pipe';
import { UnmaskDirective } from '@front/form/common';
import { FormDateRangePickerComponent } from '@front/form/form-date-picker';
import { FormInputComponent } from '@front/form/form-input';
import { FormSelectComponent, SelectOptionItemComponent } from '@front/form/form-select';
import { FormToggleComponent } from '@front/form/form-toggle';
import { SafeImgComponent } from '@front/kit/safe-img';
import { StatusComponent } from '@front/kit/status';
import { GetFirstPipe } from '@pages/account-details/modules/general/pipes/get-first.pipe';
import { BankIconPipe } from '@pages/payins/pipes/bank-icon.pipe';

export const FiltersDrawerImports: Type<unknown>[] = [
  // * Angular
  ReactiveFormsModule,

  // * Libs
  FormSelectComponent,
  FormInputComponent,
  SelectOptionItemComponent,
  FormToggleComponent,
  FormDateRangePickerComponent,
  StatusComponent,
  SafeImgComponent,
  UnmaskDirective,

  // * App
  SrcPipe,
  GetFirstPipe,
  BankIconPipe,
  ChipGroupComponent,
  ControlChipComponent,
  FindByComponent,
  AutoFormErrorDirective,
];
