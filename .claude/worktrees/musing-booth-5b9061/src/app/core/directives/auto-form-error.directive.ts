import {
  DestroyRef,
  Directive,
  inject,
  input,
  InputSignal,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControl, FormGroup, FormGroupDirective, ValidatorFn } from '@angular/forms';
import { ValidationBusService } from '@core/services/validation-bus.service';
import {
  TGroupedErrors,
  TValidationError,
  TValidationEvent,
} from '@core/types/validation-error.types';
import { ISimple } from '@ngmd/utils/interfaces';
import { filter, map, Subscription, take } from 'rxjs';

@Directive({
  selector: '[formGroup]',
})
export class AutoFormErrorDirective implements OnInit, OnDestroy {
  public errorPathMap: InputSignal<ISimple<string>> = input({});

  private formGroupDirective: FormGroupDirective = inject(FormGroupDirective);
  private validationBus: ValidationBusService = inject(ValidationBusService);
  private destroyRef: DestroyRef = inject(DestroyRef);

  private activeValidators: Map<AbstractControl, ValidatorFn> = new Map<
    AbstractControl,
    ValidatorFn
  >();

  private activeSubscriptions: Map<AbstractControl, Subscription> = new Map<
    AbstractControl,
    Subscription
  >();

  ngOnInit(): void {
    this.init();
  }

  ngOnDestroy(): void {
    this.activeSubscriptions.forEach(sub => sub.unsubscribe());
    this.activeSubscriptions.clear();

    this.activeValidators.forEach((validator, control) => {
      control.removeValidators(validator);
      control.updateValueAndValidity({ emitEvent: false });
    });

    this.activeValidators.clear();
  }

  private init(): void {
    this.validationBus.validationErrors$
      .pipe(
        filter((event: TValidationEvent) => {
          if (event.form) {
            return event.form === this.formGroupDirective.form;
          }

          return true;
        }),
        map((event: TValidationEvent) => {
          return {
            errors: event.errors.filter(error => Boolean(error.path)),
            form: event.form,
          };
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(event => this.applyErrors(event));
  }

  private applyErrors(event: TValidationEvent): void {
    const errors: TValidationError[] = event.errors;
    const form: FormGroup = event.form || this.formGroupDirective.form;

    const groupedErrors: TGroupedErrors = this.createGroupedErrors(errors);

    this.applyServerErrorValidator(form, groupedErrors);
  }

  private createGroupedErrors(errors: TValidationError[]): TGroupedErrors {
    return errors.reduce((acc, err, index) => {
      const path: string = err.path;

      if (!acc[path]) {
        acc[path] = {};
      }

      acc[path][index] = err.message;

      return acc;
    }, {});
  }

  private applyServerErrorValidator(form: FormGroup, groupedErrors: TGroupedErrors): void {
    Object.keys(groupedErrors).forEach(path => {
      const control: AbstractControl = this.getControl(form, path);

      if (!control) return;

      if (this.activeValidators.has(control)) {
        control.removeValidators(this.activeValidators.get(control));
      }

      if (this.activeSubscriptions.has(control)) {
        this.activeSubscriptions.get(control)?.unsubscribe();
      }

      const initialValue: typeof control.value = control.value;

      const serverValidator: ValidatorFn = () => {
        return groupedErrors[path];
      };

      this.activeValidators.set(control, serverValidator);

      control.addValidators(serverValidator);
      control.updateValueAndValidity();

      const subscription: Subscription = control.valueChanges
        .pipe(
          filter(val => val !== initialValue),
          take(1),
          takeUntilDestroyed(this.destroyRef),
        )
        .subscribe(() => {
          control.removeValidators(serverValidator);
          this.activeValidators.delete(control);
          this.activeSubscriptions.delete(control);

          control.updateValueAndValidity({ emitEvent: false });
        });

      this.activeSubscriptions.set(control, subscription);
    });
  }

  private getControl(form: FormGroup, path: string): AbstractControl {
    path = this.errorPathMap()[path] || path;

    const splitPath = path
      .replace(/\[(\d+)]/g, '.$1')
      .split('.')
      .map(part => {
        const num: number = Number(part);

        return isNaN(num) ? part : num;
      });

    return form.get(splitPath);
  }
}
