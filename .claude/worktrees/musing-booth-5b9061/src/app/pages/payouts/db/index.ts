import { MaskBuilder } from '@core/classes/mask-builder.class';
import { convertFromISOFormat } from '@core/handlers/date-format.handler';
import { capitalizeFirst } from '@core/handlers/filters.handlers';
import { ISelectOption } from '@front/form/form-select';
import { TFilter } from '@front/table';
import { wrapToArray } from '@ngmd/utils/handlers';
import { PayoutsFiltersDB } from '@pages/payouts/components/payouts-filters/db';

import { EnFindByFieldNameFilter, EnSortByFilterValue } from '../components/payouts-filters/enums';
import { TPayoutsFilters } from '../types';

export const PayoutsDB = {
  columnData: [
    {
      title: 'Payout ID',
      field: 'payoutId',
      width: 176,
    },
    {
      title: 'Order ID',
      field: 'orderId',
      width: 176,
    },
    {
      title: 'Status',
      field: 'status',
      width: 120,
    },
    {
      title: 'Bank reference',
      field: 'bankReference',
      width: 176,
    },
    {
      title: 'Decline reason',
      field: 'declineReason',
      width: 148,
    },
    {
      title: 'Amount',
      field: 'amount',
      width: 120,
      align: 'right',
    },
    {
      title: 'Fee',
      field: 'fee',
      width: 88,
      align: 'right',
    },
    {
      title: 'CCY',
      field: 'currency',
      width: 88,
    },
    {
      title: 'Created date',
      field: 'createdDate',
      width: 148,
    },
    {
      title: 'Execution date',
      field: 'executionDate',
      width: 148,
    },
    {
      title: 'IBAN',
      field: 'iban',
      width: 148,
    },
    {
      title: 'Beneficiary name',
      field: 'beneficiaryName',
      width: 148,
    },
  ],
  status: {
    Executing: 'special',
    Failed: 'error',
    Processing: 'additional',
    Success: 'success',
    Reversed: 'accent',
  },
  filtersBuilder: [
    {
      get: (formData: Partial<TPayoutsFilters>): TPayoutsFilters['sortBy'] => formData.sortBy,
      build: (sortBy: TPayoutsFilters['sortBy']): TFilter => {
        const isCreatedDateAsc: boolean = sortBy?.value === EnSortByFilterValue.CREATED_DATE_ASC;

        if (!sortBy || isCreatedDateAsc) return null;

        const sortByItem = PayoutsFiltersDB.sortByItems.find(item => item?.value === sortBy?.value);

        return {
          title: `${sortByItem.label.split(':')[0]}`,
          text: `${capitalizeFirst(sortByItem.label.split(':')[1])}`,
          value: 'sortBy',
          id: sortByItem.value,
        };
      },
    },
    {
      get: (formData: Partial<TPayoutsFilters>): TPayoutsFilters['findBy'] => formData.findBy,
      build: (findBy: TPayoutsFilters['findBy']): TFilter => {
        if (!findBy?.fieldValue) return null;

        const fieldNameLabel: string = PayoutsFiltersDB.fieldNameItems.find(
          item => item.value === findBy.fieldName.value,
        )?.label;

        const fieldName: string = findBy.fieldName.value as string;

        const fieldValue: string =
          fieldName === EnFindByFieldNameFilter.CURRENCY
            ? (findBy.fieldValue as ISelectOption<string>)?.label
            : capitalizeFirst(findBy.fieldValue as string);

        return {
          title: fieldNameLabel,
          text: fieldValue,
          value: 'findBy',
          id: fieldValue,
        };
      },
    },
    {
      get: (formData: Partial<TPayoutsFilters>): TPayoutsFilters['date'] => formData.date,
      build: (date: TPayoutsFilters['date']): TFilter => {
        if (!date?.dateRange) return null;

        const dateRangeText = `${convertFromISOFormat(date.dateRange.from)} - ${convertFromISOFormat(date.dateRange.to)}`;

        return {
          title: date.dateName.label,
          text: dateRangeText,
          value: 'date',
          id: 'dateRange',
        };
      },
    },
    {
      get: (formData: Partial<TPayoutsFilters>): TPayoutsFilters['status'] => formData.status,
      build: (statusData: TPayoutsFilters['status']): TFilter | TFilter[] => {
        if (!statusData) return null;

        return wrapToArray(statusData).map((status: string) => ({
          title: 'Status',
          text: status,
          value: 'status',
          id: status,
        }));
      },
    },
  ],
  maskitoOptions: {
    [EnFindByFieldNameFilter.AMOUNT]: MaskBuilder.numberMask(),
    [EnFindByFieldNameFilter.PAYOUT_ID]: MaskBuilder.uuidMask(),
    [EnFindByFieldNameFilter.IBAN]: MaskBuilder.ibanMask(),
  },
  errorPathMap: {
    findByFieldName: 'findBy.fieldName',
    findByFieldValue: 'findBy.fieldValue',
    dateName: 'date.dateName',
    dateFrom: 'date.dateRange',
    dateTo: 'date.dateRange',
  },
} as const;
