import { ChangeDetectionStrategy, Component, inject, input, InputSignal } from '@angular/core';
import { ControlContainer, FormGroupName } from '@angular/forms';
import { CURRENCY_OPTIONS_MAP } from '@core/constants/currency-options-map';
import { ISelectOption } from '@front/form/form-select';
import { MaskitoOptions } from '@maskito/core';
import { ISimple } from '@ngmd/utils/interfaces';

import { FindByImports } from './imports';

@Component({
  selector: 'ng-find-by',
  imports: FindByImports,
  viewProviders: [
    {
      provide: ControlContainer,
      useExisting: FormGroupName,
    },
  ],
  templateUrl: './find-by.component.html',
  styleUrls: ['./find-by.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FindByComponent {
  public items: InputSignal<ISelectOption[]> = input();
  public maskitoOptions: InputSignal<ISimple<MaskitoOptions>> = input(null);
  public unmaskHandler: InputSignal<(value: string) => any> = input(null);

  protected currencyOptions: ISelectOption[] = Object.values(CURRENCY_OPTIONS_MAP);

  protected controlContainer: ControlContainer = inject(ControlContainer);
}
