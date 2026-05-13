import { ValidatorFn } from '@angular/forms';
import { ErrorMessage, FormValidators, TFormPattern } from '@front/form/common';

// паттерны валидации для переиспользования
export const ValidationPatterns: Record<string, TFormPattern> = {
  UUID: {
    pattern: /^.{36,}$/,
    message: new ErrorMessage('Enter a valid UUID'),
    optional: true,
  },

  EMAIL: {
    pattern: new RegExp(
      '^(' +
        // local-part (dot-atom)
        "(?!\\.)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+" +
        "(\\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*" +
        '|' +
        // local-part (quoted, RFC 5322)
        '"(?:[\\x20\\x21\\x23-\\x5B\\x5D-\\x7E]|\\\\[\\x00-\\x7F])+"' +
        ')@(' +
        // domain name
        '(([a-zA-Z0-9]+(-[a-zA-Z0-9]+)*)\\.)+[a-zA-Z]{2,63}' +
        '|' +
        // IPv4 literal
        '\\[' +
        '(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)' +
        '(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}' +
        '\\]' +
        ')$',
    ),
    message: new ErrorMessage('Enter a valid email (e.g.,example@domain.com)'),
    optional: true,
  },

  NUMBER: {
    pattern: /^\d+(\.\d+)?$/,
    message: new ErrorMessage('Must be a number'),
    optional: true,
  },

  BANK_REFERENCE: {
    pattern: /^(?:[^\p{L}]|\p{sc=Latin})*$/u,
    message: new ErrorMessage('Only latin letters are allowed. Other characters are permitted'),
    optional: true,
  },
} as const;

export const createValidationPattern = (
  pattern: RegExp,
  errorMessage: string,
  optional = true,
): TFormPattern => ({
  pattern,
  message: new ErrorMessage(errorMessage),
  optional,
});

// можно юзать в сразу в контроле
export const PatternValidators = {
  uuid: (): ValidatorFn => FormValidators.pattern(ValidationPatterns['UUID']),
  email: (): ValidatorFn => FormValidators.pattern(ValidationPatterns['EMAIL']),
  number: (): ValidatorFn => FormValidators.pattern(ValidationPatterns['NUMBER']),
  bankReference: (): ValidatorFn => FormValidators.pattern(ValidationPatterns['BANK_REFERENCE']),
};
