import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { TValidationError, TValidationEvent } from '@core/types/validation-error.types';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ValidationBusService {
  public validationErrors$: Subject<TValidationEvent> = new Subject<TValidationEvent>();

  public broadcast(errors: TValidationError[], form: FormGroup = null): void {
    this.validationErrors$.next({ errors, form });
  }
}
