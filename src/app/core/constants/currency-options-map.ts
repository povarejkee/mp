import { EnCurrency } from '@core/enums/currency.enum';
import { SelectOption } from '@front/form/form-select';

export const CURRENCY_OPTIONS_MAP = {
  [EnCurrency.EUR]: new SelectOption('Euro (EUR)', EnCurrency.EUR),
  [EnCurrency.GBP]: new SelectOption('British Pound Sterling (GBP)', EnCurrency.GBP),
};
