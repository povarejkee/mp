import { FormGroup } from '@angular/forms';

export type TValidationError = {
  message: string;
  path: string;
};

export type TValidationResponse = {
  errors: TValidationError[];
};

export type TValidationEvent = {
  errors: TValidationError[];
  form: FormGroup;
};

export type TGroupedErrors = Record<string, Record<string, string>>;
