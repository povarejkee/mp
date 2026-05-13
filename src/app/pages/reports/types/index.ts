import { UrlOptions } from '@ngmd/utils/http';

export type TReportsQueryParams = { continuationToken?: string };
export type TReportsUrlOptions = UrlOptions<null, TReportsQueryParams>;

export type TReportIdUrlOptions = UrlOptions<{ reportId: string }>;

export type TReportStatusAppearance = {
  Done: 'success';
  Failed: 'error';
  Processing: 'additional';
};

export type TReportTypeAppearance = {
  Payins: 'blue';
  Payouts: 'clear';
};

export type TReportTypeIcon = {
  Payins: 'payin';
  Payouts: 'payout';
};
