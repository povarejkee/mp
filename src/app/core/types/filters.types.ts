import { ISelectOption } from '@front/form/form-select';

export type TDateRange = {
  from: string;
  to: string;
};

export type TFindBy = {
  fieldName: ISelectOption;
  fieldValue: ISelectOption<string> | string;
};

export type TSelectDate = {
  dateName: ISelectOption;
  dateRange: TDateRange;
};
