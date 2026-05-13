import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class SecurityValidators {
  public static passwordValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors => {
      const errors: ValidationErrors = {};
      const value: string = control.value || '';

      if (value.length < 8 || value.length > 64) {
        errors['length'] = true;
      }

      if (!/[a-z]/.test(value) || !/[A-Z]/.test(value)) {
        errors['letters'] = true;
      }

      if (!/[0-9]/.test(value)) {
        errors['number'] = true;
      }

      if (!/[$@!%*?&#^()\-_=+{}\][\\|/":';><.,`]/.test(value)) {
        errors['special'] = true;
      }

      const passwordControl = control.parent?.get('currentPassword');

      if (value && value === passwordControl?.value) {
        errors['reuse'] = true;
      }

      if (Object.keys(errors).length === 0) {
        return null;
      }

      return errors;
    };
  }
}
