export const FasterPaymentsStatusMap = {
  requested: 'Requested',
  notSet: 'NotSet',
  approved: 'Approved',
} as const;

export type TFasterPaymentsStatus =
  (typeof FasterPaymentsStatusMap)[keyof typeof FasterPaymentsStatusMap];
