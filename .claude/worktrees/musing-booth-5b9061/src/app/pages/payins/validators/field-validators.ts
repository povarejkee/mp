import { ValidatorFn, Validators } from '@angular/forms';
import { PatternValidators } from '@core/modules/form/constants/validation-patterns.constants';
import { createFieldValidators } from '@core/modules/form/handlers/validators.handlers';
import { TFormPattern } from '@front/form/common';

import { EnFindByFieldNameFilter } from '../enums';

// rules for 'Find by' field in Payins page
const VALIDATION_RULES: Partial<
  Record<EnFindByFieldNameFilter, Array<TFormPattern | ValidatorFn>>
> = {
  [EnFindByFieldNameFilter.ORDER_ID]: [
    Validators.maxLength(255),
  ],
  [EnFindByFieldNameFilter.BANK_REFERENCE]: [
    Validators.maxLength(255),
    PatternValidators.bankReference(),
  ],
  [EnFindByFieldNameFilter.TRANSACTION_ID]: [
    PatternValidators.uuid(),
  ],
  [EnFindByFieldNameFilter.CUSTOMER_ID]: [
    Validators.maxLength(255),
  ],
  [EnFindByFieldNameFilter.CUSTOMER_EMAIL]: [
    Validators.maxLength(254),
    PatternValidators.email(),
  ],
  [EnFindByFieldNameFilter.CURRENCY]: [],
};

export const createFieldValidator = (fieldValue: EnFindByFieldNameFilter): ValidatorFn[] => {
  return createFieldValidators(VALIDATION_RULES, fieldValue);
};
