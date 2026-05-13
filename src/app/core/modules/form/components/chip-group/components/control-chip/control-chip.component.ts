import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
  Signal,
} from '@angular/core';

import { ChipGroupComponent } from '../../chip-group-component';
import { ControlChipImports } from './imports';

@Component({
  selector: 'ng-control-chip',
  imports: ControlChipImports,
  templateUrl: './control-chip.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ControlChipComponent {
  public chipValue: InputSignal<any> = input();
  public text: InputSignal<string> = input();

  public clicked: OutputEmitterRef<void> = output();

  public chipGroup: ChipGroupComponent = inject(ChipGroupComponent);

  public selected: Signal<boolean> = computed(() => {
    if (Array.isArray(this.chipGroup.value())) {
      return this.chipGroup.value().includes(this.chipValue());
    }

    return this.chipGroup.value() === this.chipValue();
  });

  protected onClick(): void {
    this.clicked.emit();
  }
}
