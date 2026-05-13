export interface IReports {
  continuationToken: string;
  reports: TReport[];
}

export type TReport = {
  createDate: Date;
  generatedDate: Date;
  reportId: string;
  status: TReportStatus;
  type: TReportType;
};

export type TReportStatus = 'Done' | 'Failed' | 'Processing';
export type TReportType = 'Payins' | 'Payouts';
