import { AbstractControl, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { IBAN_MAX_LENGTH } from '@core/constants/iban.constants';
import { TG_MAX_LENGTH, TG_MIN_LENGTH, TG_PREFIX } from '@core/constants/telegram.constants';

export class CoreValidators {
  public static iban(optional: boolean = false): ValidatorFn {
    const maxLengthValidator = Validators.maxLength(IBAN_MAX_LENGTH);

    return (control: AbstractControl<string>): ValidationErrors | null => {
      const value = control.value;

      if (!value) {
        return optional ? null : { required: true };
      }

      const normalized = value.replace(/\s+/g, '');

      const maxLengthError = maxLengthValidator({
        ...control,
        value: normalized,
      } as AbstractControl);
      if (maxLengthError) {
        return maxLengthError;
      }

      if (!/^[A-Z0-9]+$/.test(normalized)) {
        return { invalidCharacters: 'Only latin letters and numbers are allowed' };
      }

      if (!/^[A-Z]{2}/.test(normalized)) {
        return { invalidCountryCode: 'The first two characters must be letters (country code)' };
      }

      if (!/^[A-Z]{2}\d{2}/.test(normalized)) {
        return {
          invalidCheckDigits: 'The third and fourth characters must be digits (check digits)',
        };
      }

      return null;
    };
  }

  public static telegram(): ValidatorFn {
    const minLengthValidator: ValidatorFn = Validators.minLength(TG_MIN_LENGTH);
    const maxLengthValidator: ValidatorFn = Validators.maxLength(TG_MAX_LENGTH);

    return (control: AbstractControl<string>): ValidationErrors | null => {
      const cleanValue: string = control.value?.replace(new RegExp(TG_PREFIX, 'g'), '');

      if (!cleanValue) {
        return null;
      }

      if (/\s/.test(cleanValue)) {
        return { includeSpaces: 'Spaces are not allowed' };
      }

      if (/^\d/.test(cleanValue)) {
        return { startsWithNumber: 'The first character must be a letter' };
      }

      if (!/^[A-Za-z0-9_]*$/.test(cleanValue)) {
        return { invalidSymbols: 'Only latin letters, numbers and underscores' };
      }

      const minLengthError = minLengthValidator({
        ...control,
        value: cleanValue,
      } as AbstractControl);
      if (minLengthError) {
        return minLengthError;
      }

      const maxLengthError = maxLengthValidator({
        ...control,
        value: cleanValue,
      } as AbstractControl);
      if (maxLengthError) {
        return maxLengthError;
      }

      return null;
    };
  }
}
