import {
  AfterContentInit,
  ChangeDetectionStrategy,
  Component,
  contentChildren,
  forwardRef,
  input,
  InputSignal,
  Signal,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { BaseFormControlComponent } from '@core/modules/form/classes/BaseFormControlComponent';

import { ControlChipComponent } from './components/control-chip/control-chip.component';

@Component({
  selector: 'ng-chip-group',
  imports: [],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ChipGroupComponent),
      multi: true,
    },
  ],
  templateUrl: './chip-group-component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChipGroupComponent extends BaseFormControlComponent implements AfterContentInit {
  public mode: InputSignal<'checkbox' | 'radio'> = input<'checkbox' | 'radio'>('radio');

  public controlChips: Signal<readonly ControlChipComponent[]> = contentChildren(
    ControlChipComponent,
    {
      descendants: true,
    },
  );

  ngAfterContentInit(): void {
    this.controlChips().forEach((chip: ControlChipComponent) => {
      chip.clicked.subscribe(() => {
        if (this.mode() === 'radio') {
          this.handleRadioMode(chip);
        } else if (this.mode() === 'checkbox') {
          this.handleCheckboxMode(chip);
        }
      });
    });
  }

  private handleRadioMode(chip: ControlChipComponent): void {
    this.setValue(chip.chipValue());
  }

  private handleCheckboxMode(chip: ControlChipComponent): void {
    const currentArray: string[] = Array.isArray(this.value())
      ? this.value()
      : [this.value() ?? []].flat();

    if (currentArray.includes(chip.chipValue())) {
      this.setValue(currentArray.filter((v: string) => v !== chip.chipValue()));
    } else {
      this.setValue([...currentArray, chip.chipValue()]);
    }
  }
}
