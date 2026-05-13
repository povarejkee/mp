import { TFindBy, TSelectDate } from '@core/types/filters.types';
import { ISelectOption } from '@front/form/form-select';
import { UrlOptions } from '@ngmd/utils/http';

// todo нужен ли этот тип, если имеем енамку EnStatusFilter?
export type TPayoutStatus = 'Executing' | 'Failed' | 'Processing' | 'Reversed' | 'Success';

export type TPayoutsFilters = {
  date: TSelectDate;
  findBy: TFindBy;
  sortBy: ISelectOption;
  status: TPayoutStatus[];
};

export type TPayoutsQueryParams = {
  dateFrom?: string;
  dateName?: string;
  dateTo?: string;
  findByFieldName?: string;
  findByFieldValue?: string;
  sortBy?: string;
  status?: string[];
};

export type TReportBody = {
  dateFrom?: string;
  dateName?: string;
  dateTo?: string;
  findByFieldName?: string;
  findByFieldValue?: string;
  sortBy?: string;
  status?: string[];
};

export type TStatus = {
  Executing: 'special';
  Failed: 'error';
  Processing: 'additional';
  Reversed: 'accent';
  Success: 'success';
};

export type TPayoutStatusOption = {
  label: string;
  status: TStatus[TPayoutStatus];
  value: TPayoutStatus;
};

export type TPayoutByIdUrlOptions = UrlOptions<{ payoutId: string }>;
