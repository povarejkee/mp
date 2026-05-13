export const enum EnFindByFieldNameFilter {
  AMOUNT = 'amount',
  IBAN = 'iban',
  PAYOUT_ID = 'payoutId',
  BANK_REFERENCE = 'bankReference',
  ORDER_ID = 'orderId',
  BENEFICIARY_NAME = 'beneficiaryName',
  CURRENCY = 'currency',
}

export const enum EnSortByFilterValue {
  CREATED_DATE_DESC = 'createdDate',
  CREATED_DATE_ASC = 'createdDate asc',
  AMOUNT_ASC = 'amount asc',
  AMOUNT_DESC = 'amount desc',
}

export const enum EnSelectDateValue {
  CREATED_DATE = 'createdDate',
  EXECUTION_DATE = 'executionDate',
}

export const enum EnStatusFilter {
  Success = 'Success',
  Processing = 'Processing',
  Executing = 'Executing',
  Failed = 'Failed',
  Reversed = 'Reversed',
}
