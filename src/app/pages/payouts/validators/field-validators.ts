import { ValidatorFn, Validators } from '@angular/forms';
import { CoreValidators } from '@core/modules/form/classes/core-validators.class';
import { PatternValidators } from '@core/modules/form/constants/validation-patterns.constants';
import { createFieldValidators } from '@core/modules/form/handlers/validators.handlers';
import { TFormPattern } from '@front/form/common';

import { EnFindByFieldNameFilter } from '../components/payouts-filters/enums';

// rules for 'Find by' field in Payouts page
const VALIDATION_RULES: Partial<
  Record<EnFindByFieldNameFilter, Array<TFormPattern | ValidatorFn>>
> = {
  [EnFindByFieldNameFilter.IBAN]: [
    CoreValidators.iban(true),
  ],
  [EnFindByFieldNameFilter.BANK_REFERENCE]: [
    Validators.maxLength(255),
    PatternValidators.bankReference(),
  ],
  [EnFindByFieldNameFilter.BENEFICIARY_NAME]: [
    Validators.maxLength(255),
  ],
  [EnFindByFieldNameFilter.ORDER_ID]: [
    Validators.maxLength(255),
  ],
  [EnFindByFieldNameFilter.PAYOUT_ID]: [
    PatternValidators.uuid(),
  ],
};

export const createFieldValidator = (fieldValue: EnFindByFieldNameFilter): ValidatorFn[] => {
  return createFieldValidators(VALIDATION_RULES, fieldValue);
};
