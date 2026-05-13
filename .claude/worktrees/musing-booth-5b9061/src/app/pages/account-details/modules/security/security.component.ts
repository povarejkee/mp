import {
  ChangeDetectionStrategy,
  Component,
  effect,
  EffectRef,
  inject,
  OnInit,
} from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { updateTreeValidity } from '@ngmd/utils/form';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { State, useState } from '@ngmd/utils/state';

import { SecurityApiHub } from './api';
import { SecurityImports, SecurityProviders } from './imports';
import { SecurityService } from './services/security.service';
import { SecurityState } from './state';
import { SecurityValidators } from './validators';

@Component({
  selector: 'ng-security',
  imports: SecurityImports,
  providers: SecurityProviders,
  templateUrl: './security.component.html',
  styleUrl: './security.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecurityComponent implements OnInit {
  // * Injections
  private fb: FormBuilder = inject(FormBuilder);
  private securityService: SecurityService = inject(SecurityService);
  // * API
  protected apiHub$: ApiHub<SecurityApiHub> = useApiHub(SecurityApiHub);
  // * State
  protected state: State<SecurityState> = useState(SecurityState);

  // * Effects
  private editModeEffect: EffectRef = effect(() => {
    if (!this.state.isEditMode()) {
      this.form?.reset();
      this.form?.disable();
    }
  });

  // * Props
  protected form: FormGroup = null;

  // * Hooks
  ngOnInit(): void {
    this.initForm();
  }

  // * Methods
  private initForm(): void {
    this.form = this.fb.group(
      {
        currentPassword: ['', [Validators.required]],
        newPassword: [
          '',
          [
            Validators.required,
            Validators.minLength(8),
            SecurityValidators.passwordValidator(),
          ],
        ],
        confirmPassword: ['', [this.confirmPasswordValidator()]],
      },
      {
        validators: this.confirmPasswordGroupValidator(),
      },
    );

    // trigger passwordValidator if changing "password" field:
    this.form.get('currentPassword').valueChanges.subscribe(() => {
      this.form.get('newPassword').updateValueAndValidity({ emitEvent: false });
    });

    this.form.disable();
  }

  private confirmPasswordGroupValidator(): ValidatorFn {
    return (group: AbstractControl): ValidationErrors => {
      const newPasswordControl: AbstractControl = group.get('newPassword');
      const confirmPasswordControl: AbstractControl = group.get('confirmPassword');

      if (!newPasswordControl) {
        return null;
      }

      if (newPasswordControl?.value !== confirmPasswordControl.value) {
        const currentErrors: ValidationErrors = confirmPasswordControl?.errors || {};

        // Don't override required error
        if (!currentErrors['required']) {
          confirmPasswordControl.setErrors({
            ...currentErrors,
            mismatch: 'Passwords do not match',
          });
        }

        return {
          mismatch: 'Passwords do not match',
        };
      }

      const errors: ValidationErrors = confirmPasswordControl?.errors;
      if (errors?.['mismatch']) {
        delete errors['mismatch'];
        confirmPasswordControl?.setErrors(Object.keys(errors).length ? errors : null);
      }

      return null;
    };
  }

  // we need this validator, because control validators will erase mismath error
  // from parent group validator with every validation
  // it will cause UX problems (you can check it)
  private confirmPasswordValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors => {
      if (!control) {
        return null;
      }

      if (!control.value) {
        return {
          required: true,
        };
      }

      if (control.parent?.errors?.['mismatch']) {
        return {
          mismatch: true,
        };
      }

      return null;
    };
  }

  protected onEdit(): void {
    this.state.isEditMode.set(true);
    this.form.enable();
  }

  protected onCancel(): void {
    this.state.isEditMode.set(false);
  }

  protected onSave(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.form.markAllAsDirty();
      updateTreeValidity(this.form);

      return;
    }

    this.securityService.changePassword({
      currentPassword: this.form.get('currentPassword')?.value,
      newPassword: this.form.get('newPassword')?.value,
    });
  }
}
