import { MaskBuilder } from '@core/classes/mask-builder.class';
import { convertFromISOFormat } from '@core/handlers/date-format.handler';
import { capitalizeFirst } from '@core/handlers/filters.handlers';
import { ISelectOption } from '@front/form/form-select';
import { TFilter } from '@front/table';
import { wrapToArray } from '@ngmd/utils/handlers';

import {
  EnDateNameFilter,
  EnFindByFieldNameFilter,
  EnPayinStatusAppearance,
  EnSortByFilter,
  EnStatusFilter,
  EnTypeFilter,
} from '../enums';
import { TFormData } from '../types';

export const PayinsDB = {
  columnData: [
    {
      title: 'Order ID',
      field: 'orderId',
      width: 192,
    },
    {
      title: 'Status',
      field: 'status',
      width: 120,
    },
    {
      title: 'Decline reason',
      field: 'declineReason',
      width: 148,
    },
    {
      title: 'Type',
      field: 'type',
      width: 120,
    },
    {
      title: 'Bank',
      field: 'bankId',
      width: 72,
    },
    {
      title: 'Bank reference',
      field: 'bankReference',
      width: 176,
    },
    {
      title: 'Amount',
      field: 'amount',
      width: 120,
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
      title: 'Settled date',
      field: 'settledDate',
      width: 136,
    },
    {
      title: 'Settlement amount',
      field: 'settlementAmount',
      width: 148,
    },
    {
      title: 'Transaction ID',
      field: 'transactionId',
      width: 148,
    },
    {
      title: 'Bank transaction ID',
      field: 'bankTransactionId',
      width: 148,
    },
  ],
  status: {
    Failed: EnPayinStatusAppearance.FAILED,
    Pending: EnPayinStatusAppearance.PENDING,
    Processing: EnPayinStatusAppearance.PROCESSING,
    Sent: EnPayinStatusAppearance.SENT,
    Success: EnPayinStatusAppearance.SUCCESS,
  },
  typeAppearance: {
    [EnTypeFilter.PURCHASE]: 'blue',
    [EnTypeFilter.REFUND]: 'caution',
  },
  filters: {
    sortBy: [
      { label: 'Created day: newest to oldest', value: EnSortByFilter.CREATED_DATE },
      { label: 'Created day: oldest to newest', value: EnSortByFilter.CREATED_DATE_ASC },
      { label: 'Amount: lowest to highest', value: EnSortByFilter.AMOUNT },
      { label: 'Amount: highest to lowest', value: EnSortByFilter.AMOUNT_DESC },
    ],
    findBy: [
      { label: 'Order ID', value: EnFindByFieldNameFilter.ORDER_ID },
      { label: 'Bank reference', value: EnFindByFieldNameFilter.BANK_REFERENCE },
      { label: 'Amount', value: EnFindByFieldNameFilter.AMOUNT },
      { label: 'Currency', value: EnFindByFieldNameFilter.CURRENCY },
      { label: 'Transaction ID', value: EnFindByFieldNameFilter.TRANSACTION_ID },
      { label: 'Customer ID', value: EnFindByFieldNameFilter.CUSTOMER_ID },
      { label: 'Customer email', value: EnFindByFieldNameFilter.CUSTOMER_EMAIL },
    ],
    date: [
      { label: 'Created date', value: EnDateNameFilter.CREATED_DATE },
      { label: 'Settled date', value: EnDateNameFilter.SETTLED_DATE },
    ],
    status: [
      { title: 'Success', value: EnStatusFilter.SUCCESS, status: EnPayinStatusAppearance.SUCCESS },
      { title: 'Pending', value: EnStatusFilter.PENDING, status: EnPayinStatusAppearance.PENDING },
      {
        title: 'Processing',
        value: EnStatusFilter.PROCESSING,
        status: EnPayinStatusAppearance.PROCESSING,
      },
      { title: 'Sent', value: EnStatusFilter.SENT, status: EnPayinStatusAppearance.SENT },
      { title: 'Failed', value: EnStatusFilter.FAILED, status: EnPayinStatusAppearance.FAILED },
    ],
    type: [
      { title: 'Purchase', value: EnTypeFilter.PURCHASE },
      { title: 'Refund', value: EnTypeFilter.REFUND },
    ],
    isSettledTransactions: [
      { title: 'Settled', value: true },
      { title: 'Not settled', value: false },
    ],
  },
  filtersBuilder: [
    {
      get: (formData: Partial<TFormData>): TFormData['sortBy'] => formData.sortBy,
      build: (sortBy: TFormData['sortBy']): TFilter => {
        const sortByValue: string = typeof sortBy === 'string' ? sortBy : (sortBy?.value as string);

        if (!sortByValue || sortByValue === EnSortByFilter.CREATED_DATE) return null;

        const sortByLabel: string = PayinsDB.filters.sortBy.find(
          item => item.value === sortByValue,
        )?.label;

        if (!sortByLabel) return null;

        return {
          title: `${sortByLabel.split(':')[0]}`,
          text: `${capitalizeFirst(sortByLabel.split(':')[1])}`,
          value: 'sortBy',
          id: sortByValue,
        };
      },
    },
    {
      get: (formData: Partial<TFormData>): TFormData['findBy'] => formData.findBy,
      build: (findBy: TFormData['findBy']): TFilter => {
        if (!findBy?.fieldValue || !findBy?.fieldName) return null;

        const fieldNameLabel: string = PayinsDB.filters.findBy.find(
          item => item.value === findBy.fieldName.value,
        )?.label;

        const fieldName: string = findBy.fieldName.value as string;

        const fieldValue: string =
          fieldName === EnFindByFieldNameFilter.CURRENCY
            ? (findBy.fieldValue as ISelectOption<string>)?.label
            : // ts почему то думает, что просто кастовать к стринге не имеет смысла, поэтому такой вот костыль
              capitalizeFirst(findBy.fieldValue as unknown as string);

        return {
          title: fieldNameLabel,
          text: fieldValue,
          value: 'findBy',
          id: fieldValue,
        };
      },
    },
    {
      get: (formData: Partial<TFormData>): TFormData['date'] => formData.date,
      build: (date: TFormData['date']): TFilter => {
        if (!date?.dateRange || !date?.dateName) return null;

        const dateNameLabel: string = PayinsDB.filters.date.find(
          item => item.value === (date.dateName.value as string),
        )?.label;

        return {
          title: dateNameLabel,
          text: `${convertFromISOFormat(date.dateRange.from)} - ${convertFromISOFormat(date.dateRange.to)}`,
          value: 'date',
          id: 'dateRange',
        };
      },
    },
    {
      get: (formData: Partial<TFormData>): TFormData['status'] => formData.status,
      build: (statusData: TFormData['status']): TFilter | TFilter[] => {
        if (!statusData) return null;

        return wrapToArray(statusData).map((status: string) => ({
          title: 'Status',
          text: status,
          value: 'status',
          id: status,
        }));
      },
    },
    {
      get: (formData: Partial<TFormData>): TFormData['type'] => formData.type,
      build: (type: TFormData['type']): TFilter | TFilter[] => {
        if (!type) return null;

        return wrapToArray(type).map((typeValue: string) => ({
          title: 'Type',
          text: typeValue,
          value: 'type',
          id: typeValue,
        }));
      },
    },
    {
      get: (formData: Partial<TFormData>): TFormData['bankId'] => formData.bankId,
      build: (bankId: TFormData['bankId']): TFilter | TFilter[] => {
        if (!bankId) return null;

        return {
          title: 'Bank',
          text: bankId,
          value: 'bankId',
          id: bankId,
        };
      },
    },
    {
      get: (formData: Partial<TFormData>): TFormData['isSettledTransactions'] =>
        formData.isSettledTransactions,
      build: (isSettledTransactions: TFormData['isSettledTransactions']): TFilter | TFilter[] => {
        if (!isSettledTransactions) return null;

        return wrapToArray(isSettledTransactions).map((value: boolean) => ({
          title: 'Settlement status',
          text: value ? 'Settled' : 'Not settled',
          value: 'isSettledTransactions',
          id: value as unknown as string,
        }));
      },
    },
    {
      get: (formData: Partial<TFormData>): TFormData['showAttempted'] => formData.showAttempted,
      build: (showAttempted: TFormData['showAttempted']): TFilter | TFilter[] => {
        if (showAttempted !== true) return null;

        return {
          title: 'Show attempted transactions',
          text: 'on',
          value: 'showAttempted',
          id: String(showAttempted),
        };
      },
    },
  ],
  maskitoOptions: {
    [EnFindByFieldNameFilter.AMOUNT]: MaskBuilder.numberMask(),
    [EnFindByFieldNameFilter.TRANSACTION_ID]: MaskBuilder.uuidMask(),
    [EnFindByFieldNameFilter.CUSTOMER_EMAIL]: MaskBuilder.noSpacesMask(),
  },
  errorPathMap: {
    findByFieldName: 'findBy.fieldName',
    findByFieldValue: 'findBy.fieldValue',
    dateName: 'date.dateName',
    dateFrom: 'date.dateRange',
    dateTo: 'date.dateRange',
  },
} as const;
