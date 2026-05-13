export const enum EnSortByFilter {
  CREATED_DATE = 'createdDate',
  CREATED_DATE_ASC = 'createdDate asc',
  AMOUNT = 'amount',
  AMOUNT_DESC = 'amount desc',
}

export const enum EnFindByFieldNameFilter {
  ORDER_ID = 'orderId',
  BANK_REFERENCE = 'bankReference',
  AMOUNT = 'amount',
  TRANSACTION_ID = 'transactionId',
  CUSTOMER_ID = 'customerId',
  CUSTOMER_EMAIL = 'customerEmail',
  CURRENCY = 'currency',
}

export const enum EnDateNameFilter {
  CREATED_DATE = 'createdDate',
  SETTLED_DATE = 'settledDate',
}

export const enum EnStatusFilter {
  SUCCESS = 'Success',
  PROCESSING = 'Processing',
  SENT = 'Sent',
  PENDING = 'Pending',
  FAILED = 'Failed',
}

export const enum EnTypeFilter {
  PURCHASE = 'Purchase',
  REFUND = 'Refund',
}

export const enum EnConfigName {
  DETAILS = 'details',
}

export const enum EnPayinStatusAppearance {
  FAILED = 'error',
  SUCCESS = 'success',
  PROCESSING = 'additional',
  PENDING = 'caution',
  SENT = 'blue',
}

export const enum EnPayinStatus {
  FAILED = 'Failed',
  SUCCESS = 'Success',
  PROCESSING = 'Processing',
  PENDING = 'Pending',
  SENT = 'Sent',
}
