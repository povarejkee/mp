import { Injectable, signal, WritableSignal } from '@angular/core';
import { NgControl } from '@angular/forms';

@Injectable()
export class OverrideErrorStrategyService {
  private readonly errorStrategyUpdateOn: WritableSignal<'default' | 'invalid'> = signal('default');

  public isShowErrors: (formControl: NgControl) => boolean = (formControl: NgControl): boolean => {
    const isInvalid: boolean = formControl.invalid;
    const isForcedInvalidStrategy: boolean = this.errorStrategyUpdateOn() === 'invalid';
    const isTouchedAndDirty: boolean = formControl.touched && formControl.dirty;

    return isInvalid && (isForcedInvalidStrategy || isTouchedAndDirty);
  };

  public setError(): void {
    this.errorStrategyUpdateOn.set('invalid');
  }

  public resetError(): void {
    this.errorStrategyUpdateOn.set('default');
  }
}
