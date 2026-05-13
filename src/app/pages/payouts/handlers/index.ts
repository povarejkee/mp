import { CURRENCY_OPTIONS_MAP } from '@core/constants/currency-options-map';
import { findSelectOptionFromQueryParams } from '@core/handlers/query-params.handler';
import { TDateRange, TFindBy, TSelectDate } from '@core/types/filters.types';
import { TFilterBuilder } from '@core/types/filters-builder.types';
import { ISelectOption } from '@front/form/form-select';
import { TFilter } from '@front/table';
import { excludeEmptyProps, wrapToArray } from '@ngmd/utils/handlers';
import { ISimple } from '@ngmd/utils/interfaces';

import { EnFindByFieldNameFilter, EnSortByFilterValue } from '../components/payouts-filters/enums';
import { TPayoutsFilters, TPayoutsQueryParams, TPayoutStatus, TReportBody } from '../types';

export function mapFormDataToFiltersArray(
  formData: Partial<TPayoutsFilters>,
  filterBuilders: TFilterBuilder<TPayoutsFilters, TFilter>[],
): TFilter[] {
  if (!formData) return [];

  const result: TFilter[] = [];

  for (const builder of filterBuilders) {
    const raw: unknown = builder.get(formData);
    const built: TFilter | TFilter[] = builder.build(raw);

    if (!built) continue;

    result.push(...wrapToArray(built));
  }

  return result;
}

export function isString(x: unknown): x is string {
  return typeof x === 'string';
}

export function getSortByValue(sortByValue: string): string {
  const isCreatedDateAsc: boolean = sortByValue === EnSortByFilterValue.CREATED_DATE_ASC;

  if (!sortByValue || isCreatedDateAsc) return null;

  return sortByValue;
}

export function getFieldValue(fieldValue: ISimple<string> | string, field?: string): string {
  if (!fieldValue) return null;

  if (isString(fieldValue)) {
    return fieldValue?.trim() || null;
  }

  return fieldValue[field] || null;
}

export function mapFormDataToQueryParams(
  formData: Partial<TPayoutsFilters>,
): Partial<TPayoutsQueryParams> {
  const fieldName: string = formData.findBy?.fieldName.value as string;
  const fieldValue: string = getFieldValue(formData.findBy?.fieldValue, 'value');

  const dateName: string = formData.date?.dateName?.value as string;
  const dateRange: TDateRange = formData.date?.dateRange;
  const dateFrom = formData.date?.dateRange?.from;
  const dateTo = formData.date?.dateRange?.to;

  return excludeEmptyProps({
    findByFieldName: fieldValue ? fieldName : null,
    findByFieldValue: fieldValue ?? null,
    dateName: dateRange ? dateName : null,
    dateFrom,
    dateTo,
    status: formData.status ?? null,
    sortBy: getSortByValue(formData.sortBy?.value as string),
  });
}

export function mapQueryParamsToFormData(
  params: Partial<TPayoutsQueryParams>,
  sortByItems: ISelectOption[],
  selectDateItems: ISelectOption[],
  fieldNameItems: ISelectOption[],
): Partial<TPayoutsFilters> {
  const sortBy: ISelectOption = findSelectOptionFromQueryParams(params, sortByItems, 'sortBy');
  const dateName: ISelectOption = findSelectOptionFromQueryParams(
    params,
    selectDateItems,
    'dateName',
  );
  const findByFieldName: ISelectOption = findSelectOptionFromQueryParams(
    params,
    fieldNameItems,
    'findByFieldName',
  );

  const date: TSelectDate = {
    dateName: dateName ?? null,
    dateRange:
      params.dateFrom && params.dateTo
        ? {
            from: params.dateFrom,
            to: params.dateTo,
          }
        : null,
  };

  const findBy: TFindBy = {
    fieldName: findByFieldName ?? null,
    fieldValue:
      findByFieldName.value === EnFindByFieldNameFilter.CURRENCY
        ? CURRENCY_OPTIONS_MAP[params.findByFieldValue]
        : params.findByFieldValue || null,
  };

  return {
    sortBy,
    date,
    findBy,
    status: params.status ? (wrapToArray(params.status) as TPayoutStatus[]) : null,
  };
}

export function createReportBody(urlParams: Partial<TPayoutsFilters>): TReportBody {
  const sortBy: string = urlParams.sortBy?.value as string;
  const findByFieldName: string = urlParams.findBy?.fieldName.value as string;
  const findByFieldValue: string =
    findByFieldName === EnFindByFieldNameFilter.CURRENCY
      ? (urlParams.findBy?.fieldValue as ISelectOption<string>)?.value
      : // ts почему то думает, что просто кастовать к стринге не имеет смысла, поэтому такой вот костыль
        (urlParams.findBy?.fieldValue as unknown as string);
  const shouldUseSortBy: boolean = sortBy !== EnSortByFilterValue.CREATED_DATE_ASC;
  const shouldUseFindByFieldName: boolean = Boolean(findByFieldValue);
  const dateName: string = urlParams.date?.dateRange && (urlParams.date?.dateName?.value as string);

  const body: Partial<TReportBody> = {
    sortBy: shouldUseSortBy ? sortBy : null,
    findByFieldName: shouldUseFindByFieldName ? findByFieldName : null,
    findByFieldValue: findByFieldValue ?? null,
    status: urlParams.status ?? null,
    dateName,
    dateFrom: urlParams.date?.dateRange?.from,
    dateTo: urlParams.date?.dateRange?.to,
  };

  const filteredBody: TReportBody = Object.fromEntries(
    Object.entries(body).filter(([_, value]) => Boolean(value)),
  ) as TReportBody;

  return filteredBody;
}
