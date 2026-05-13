import { TGenericDetail, TPayout, TReversalInfo } from '../../../interfaces';

export const PayoutsDetailsDB = {
  payoutDetails: [
    { title: 'Payout ID', fieldName: 'payoutId' },
    { title: 'Order ID', fieldName: 'orderId' },
    { title: 'Status', fieldName: 'status', template: 'status' },
    { title: 'Bank reference', fieldName: 'bankReference' },
    { title: 'Decline reason', fieldName: 'declineReason' },
    { title: 'Fee', fieldName: 'fee' },
    { title: 'Amount', fieldName: 'amount', template: 'amount' },
    { title: 'CCY', fieldName: 'currency' },
    { title: 'Created date', fieldName: 'createdDate', template: 'date' },
    { title: 'Execution date', fieldName: 'executionDate', template: 'date' },
    { title: 'IBAN', fieldName: 'iban' },
    { title: 'Beneficiary name', fieldName: 'beneficiaryName' },
  ],
  reversalDetails: [
    { title: 'Reversal ID', fieldName: 'id' },
    { title: 'Reversal amount', fieldName: 'amount', template: 'amount' },
    { title: 'CCY', fieldName: 'currency' },
    { title: 'Reversal date', fieldName: 'reversalDate', template: 'date' },
    { title: 'Remitter IBAN', fieldName: 'remitterIban' },
    { title: 'Remitter name', fieldName: 'remitterName' },
    { title: 'Bank reference', fieldName: 'bankReference' },
    { title: 'Bank transaction ID', fieldName: 'bankTransactionId' },
  ],
} as const satisfies {
  payoutDetails: TGenericDetail<TPayout>[];
  reversalDetails: TGenericDetail<TReversalInfo>[];
};
