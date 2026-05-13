import { CURRENCY_OPTIONS_MAP } from '@core/constants/currency-options-map';
import { findSelectOptionFromQueryParams } from '@core/handlers/query-params.handler';
import { TDateRange, TSelectDate } from '@core/types/filters.types';
import { TFilterBuilder } from '@core/types/filters-builder.types';
import { ISelectOption } from '@front/form/form-select';
import { TFilter } from '@front/table';
import { getDataFromDB } from '@ngmd/utils/db';
import { excludeEmptyProps, wrapToArray } from '@ngmd/utils/handlers';
import { TFormData, TQueryParamsData, TReportBody } from '@pages/payins/types';

import { PayinsDB } from '../db';
import { EnFindByFieldNameFilter } from '../enums';

function getSelectValue(field: ISelectOption | string): string {
  if (!field) {
    return null;
  }

  if (typeof field === 'string') {
    return field;
  }

  if (typeof field === 'object' && field !== null && 'value' in field) {
    return field.value as string;
  }

  return null;
}

function normalizeArrayFilter<T>(value?: T[] | null): T[] | null {
  return Array.isArray(value) && value.length > 0 ? value : null;
}

export function mapFormDataToFiltersArray(
  formData: Partial<TFormData>,
  filterBuilders: TFilterBuilder<TFormData, TFilter>[],
): TFilter[] {
  if (!formData) return [];

  const result: TFilter[] = [];

  for (const builder of filterBuilders) {
    const raw: TFormData[keyof TFormData] = builder.get(formData);
    const built: TFilter | TFilter[] = builder.build(raw);

    if (!built) continue;

    result.push(...wrapToArray(built));
  }

  return result;
}

export function mapFormDataToQueryParams(formData: Partial<TFormData>): Partial<TQueryParamsData> {
  const defaultSortBy: string = getDataFromDB(PayinsDB, ['filters', 'sortBy'])[0].value;
  const sortByValue: string = getSelectValue(formData.sortBy);

  let fieldValue: string;
  if (formData.findBy?.fieldName?.value === EnFindByFieldNameFilter.CURRENCY) {
    fieldValue = (formData.findBy?.fieldValue as ISelectOption<string>)?.value;
  } else {
    fieldValue = formData.findBy?.fieldValue?.trim() || null;
  }

  return excludeEmptyProps({
    sortBy: sortByValue === defaultSortBy ? null : sortByValue,
    findByFieldName: fieldValue ? getSelectValue(formData.findBy?.fieldName) : null,
    findByFieldValue: fieldValue,
    dateName: formData.date?.dateRange?.to ? getSelectValue(formData.date?.dateName) : null,
    dateFrom: formData.date?.dateRange?.from,
    dateTo: formData.date?.dateRange?.to,
    status: formData.status,
    type: formData.type,
    bankId: formData.bankId,
    isSettledTransactions: formData.isSettledTransactions,
    showAttempted: formData.showAttempted || null,
  });
}

export function mapQueryParamsToFormData(
  queryParams: Partial<TQueryParamsData>,
  fieldNameItems: ISelectOption[],
  selectDateItems: ISelectOption[],
  sortByItems: ISelectOption[],
): Partial<TFormData> {
  const dateName: ISelectOption = findSelectOptionFromQueryParams<TQueryParamsData>(
    queryParams,
    selectDateItems,
    'dateName',
  );

  const hasDateRange = queryParams.dateFrom && queryParams.dateTo;
  const dateRange: TDateRange = hasDateRange
    ? {
        from: queryParams.dateFrom,
        to: queryParams.dateTo,
      }
    : null;

  const date: TSelectDate = {
    dateName: dateName ?? null,
    dateRange,
  };

  const sortBy: ISelectOption = queryParams.sortBy
    ? findSelectOptionFromQueryParams<TQueryParamsData>(queryParams, sortByItems, 'sortBy')
    : null;

  const hasFindByValue = queryParams.findByFieldName && queryParams.findByFieldValue;
  const findByFieldName: ISelectOption = hasFindByValue
    ? findSelectOptionFromQueryParams<TQueryParamsData>(
        queryParams,
        fieldNameItems,
        'findByFieldName',
      )
    : null;

  return excludeEmptyProps({
    findBy: {
      fieldName: findByFieldName,
      fieldValue:
        findByFieldName?.value === EnFindByFieldNameFilter.CURRENCY
          ? CURRENCY_OPTIONS_MAP[queryParams.findByFieldValue]
          : queryParams.findByFieldValue || null,
    },
    date,
    status: queryParams.status ? wrapToArray(queryParams.status) : null,
    type: queryParams.type ? wrapToArray(queryParams.type) : null,
    showAttempted: JSON.parse((queryParams.showAttempted as unknown as string) ?? 'false'),
    sortBy,
    isSettledTransactions: queryParams.isSettledTransactions
      ? wrapToArray(queryParams.isSettledTransactions).map(
          (v: boolean | string) => (v as unknown as string) === 'true',
        )
      : null,
    bankId: queryParams.bankId ?? null,
  });
}

export function mapFormDataToReportBody(formData: Partial<TFormData>): TReportBody {
  const fieldName: string = formData.findBy?.fieldName?.value as string;
  const fieldValue: string =
    fieldName === EnFindByFieldNameFilter.CURRENCY
      ? (formData.findBy?.fieldValue as ISelectOption<string>).value.trim()
      : formData.findBy?.fieldValue?.trim() || null;

  return excludeEmptyProps({
    bankId: formData.bankId,
    isSettledTransactions: normalizeArrayFilter(formData.isSettledTransactions),
    showAttempted: formData.showAttempted,
    status: normalizeArrayFilter(formData.status),
    type: normalizeArrayFilter(formData.type),
    sortBy: getSelectValue(formData.sortBy),
    dateName: formData?.date?.dateRange?.to && getSelectValue(formData.date.dateName),
    dateFrom: formData?.date?.dateRange?.from,
    dateTo: formData?.date?.dateRange?.to,
    findByFieldName: fieldValue ? getSelectValue(formData.findBy?.fieldName) : null,
    findByFieldValue: fieldValue,
  }) as TReportBody;
}
