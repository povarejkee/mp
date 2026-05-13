import { HttpParams } from '@angular/common/http';
import { TDateRange, TFindBy, TSelectDate } from '@core/types/filters.types';
import { ISelectOption } from '@front/form/form-select';
import { TStatusAppearance } from '@front/kit/status';
import { UrlOptions } from '@ngmd/utils/http';

import {
  EnDateNameFilter,
  EnFindByFieldNameFilter,
  EnPayinStatusAppearance,
  EnSortByFilter,
  EnStatusFilter,
  EnTypeFilter,
} from '../enums';

export type TDateFilter = {
  dateName: EnDateNameFilter;
  dateRange: TDateRange | string;
};

export type TFindByFilter = {
  findByFieldName: EnFindByFieldNameFilter;
  findByFieldValue: string;
};

export type TFilterValues = {
  bankId: string;
  date: TDateFilter;
  findBy: TFindByFilter;
  isSettledTransactions: boolean[];
  showAttempted: boolean;
  sortBy: EnSortByFilter;
  status: EnStatusFilter[];
  type: EnTypeFilter[];
};

export type TPayinsFiltersOptions = {
  bankId: ISelectOption<string>[];
  date: ISelectOption<EnDateNameFilter>[];
  findBy: ISelectOption<EnFindByFieldNameFilter>[];
  isSettledTransactions: TPayinsSettledOption[];
  showAttempted: boolean;
  sortBy: ISelectOption<EnSortByFilter>[];
  status: TPayinsStatusOption[];
  type: TPayinsTypeOption[];
};

export type TPayinsStatusOption = {
  title: string;
  value: EnStatusFilter;
  status: TStatusAppearance;
};

export type TPayinsTypeOption = {
  title: string;
  value: EnTypeFilter;
};

export type TPayinsSettledOption = {
  title: string;
  value: boolean;
};

export type TPayinsQueryParams = TReportBody & {
  continuationToken?: string;
};
export type TPayinsUrlOptions = Omit<UrlOptions<null, HttpParams | TPayinsQueryParams>, 'query'> & {
  query?: HttpParams | TPayinsQueryParams | string;
};

export type TReportBody = Partial<
  Omit<TFilterValues, 'date' | 'findBy'> &
    TFindByFilter & {
      dateFrom: string;
      dateName: EnDateNameFilter;
      dateTo: string;
    }
>;

export type TPayinStatus = {
  Failed: EnPayinStatusAppearance.FAILED;
  Pending: EnPayinStatusAppearance.PENDING;
  Processing: EnPayinStatusAppearance.PROCESSING;
  Sent: EnPayinStatusAppearance.SENT;
  Success: EnPayinStatusAppearance.SUCCESS;
};

export type TPayinTypeAppearance = {
  [EnTypeFilter.PURCHASE]: 'blue';
  [EnTypeFilter.REFUND]: 'caution';
};

export type TQueryParamsData = {
  bankId: string;
  dateFrom: string;
  dateName: string;
  dateTo: string;
  findByFieldName: string;
  findByFieldValue: string;
  isSettledTransactions: boolean[];
  showAttempted: boolean;
  sortBy: string;
  status: string[] | string;
  type: string[] | string;
  continuationToken?: string;
};

export type TFormData = {
  bankId: string;
  date: TSelectDate;
  findBy: TFindBy;
  isSettledTransactions: boolean[];
  showAttempted: boolean;
  sortBy: ISelectOption;
  status: string[];
  type: string[];
};
