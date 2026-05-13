import { TDetailItem } from '@core/components/details-list/types';

export const PayinsDetailsDB = {
  details: [
    { title: 'Order ID', field: 'orderId' },
    { title: 'Status', field: 'status' },
    { title: 'Decline reason', field: 'declineReason' },
    { title: 'Type', field: 'type' },
    { title: 'Bank', field: 'bankId' },
    { title: 'Bank reference', field: 'reference' },
    { title: 'Amount', field: 'amount' },
    { title: 'CCY', field: 'currency' },
    { title: 'Created date', field: 'createdDate' },
    { title: 'Settled date', field: 'settlementDate' },
    { title: 'Settlement amount', field: 'settlementAmount' },
    { title: 'Transaction ID', field: 'transactionId' },
    { title: 'Bank transaction ID', field: 'bankTransactionId' },
  ] as TDetailItem[],
  customer: [
    { title: 'Email', field: 'customerEmail' },
    { title: 'ID', field: 'customerId' },
    { title: 'IP', field: 'customerIp' },
    { title: 'Browser', field: 'userAgent' },
  ] as TDetailItem[],
} as const;
