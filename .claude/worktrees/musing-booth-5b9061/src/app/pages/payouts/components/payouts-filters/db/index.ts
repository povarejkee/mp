import { SelectOption } from '@front/form/form-select';

import {
  EnFindByFieldNameFilter,
  EnSelectDateValue,
  EnSortByFilterValue,
  EnStatusFilter,
} from '../enums';

export const PayoutsFiltersDB = {
  statusItems: [
    { label: 'Success', value: EnStatusFilter.Success, status: 'success' },
    { label: 'Processing', value: EnStatusFilter.Processing, status: 'additional' },
    { label: 'Executing', value: EnStatusFilter.Executing, status: 'special' },
    { label: 'Failed', value: EnStatusFilter.Failed, status: 'error' },
    { label: 'Reversed', value: EnStatusFilter.Reversed, status: 'accent' },
  ],
  fieldNameItems: [
    new SelectOption('Payout ID', EnFindByFieldNameFilter.PAYOUT_ID),
    new SelectOption('Order ID', EnFindByFieldNameFilter.ORDER_ID),
    new SelectOption('Bank reference', EnFindByFieldNameFilter.BANK_REFERENCE),
    new SelectOption('Amount', EnFindByFieldNameFilter.AMOUNT),
    new SelectOption('Currency', EnFindByFieldNameFilter.CURRENCY),
    new SelectOption('IBAN', EnFindByFieldNameFilter.IBAN),
    new SelectOption('Beneficiary name', EnFindByFieldNameFilter.BENEFICIARY_NAME),
  ],
  sortByItems: [
    new SelectOption('Created day: newest to oldest', EnSortByFilterValue.CREATED_DATE_ASC),
    new SelectOption('Created day: oldest to newest', EnSortByFilterValue.CREATED_DATE_DESC),
    new SelectOption('Amount: highest to lowest', EnSortByFilterValue.AMOUNT_DESC),
    new SelectOption('Amount: lowest to highest', EnSortByFilterValue.AMOUNT_ASC),
  ],
  selectDateItems: [
    new SelectOption('Created date', EnSelectDateValue.CREATED_DATE),
    new SelectOption('Execution date', EnSelectDateValue.EXECUTION_DATE),
  ],
} as const;
