import { ValidatorFn } from '@angular/forms';
import { FormValidators, TFormPattern } from '@front/form/common';

// создает массив валидаторов для поля, которые можно передать в setValidators
export const createFieldValidators = (
  validationRules: Record<string, Array<TFormPattern | ValidatorFn>>,
  fieldValue: string,
): ValidatorFn[] => {
  const rules: Array<TFormPattern | ValidatorFn> = validationRules[fieldValue];

  if (!rules) {
    return [];
  }

  return rules.map(rule => {
    if (typeof rule === 'function') {
      return rule;
    }

    return FormValidators.pattern(rule);
  });
};
