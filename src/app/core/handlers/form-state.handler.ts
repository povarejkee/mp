import { Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { AbstractControl } from '@angular/forms';
import { distinctUntilChanged, map, startWith } from 'rxjs';

export type TFormBooleanState =
  | 'dirty'
  | 'disabled'
  | 'enabled'
  | 'invalid'
  | 'pending'
  | 'pristine'
  | 'touched'
  | 'untouched'
  | 'valid';
export function getFormStateSignal(
  form: AbstractControl,
  state: TFormBooleanState = 'dirty',
): Signal<boolean> {
  return toSignal(
    form.events.pipe(
      startWith(null),
      map((): boolean => form[state]),
      distinctUntilChanged(),
    ),
    { initialValue: form[state] },
  );
}
