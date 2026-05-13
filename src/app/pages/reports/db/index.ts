import { TModalConfigInput } from '@front/kit/modal';
import { TColumnData } from '@front/table';

import { TReportStatusAppearance, TReportTypeAppearance, TReportTypeIcon } from '../types';

export const ReportsDB = {
  columnData: [
    {
      title: 'Report type',
      field: 'type',
      width: 156,
    },
    {
      title: 'Date/time requested',
      field: 'createDate',
      width: 192,
    },
    {
      title: 'Date/time generated',
      field: 'generatedDate',
      width: 192,
    },
    {
      title: 'Status',
      field: 'status',
      width: 156,
    },
    {
      title: 'Action',
      field: 'action',
      align: 'right',
      width: 100,
    },
  ],
  statusAppearance: {
    Failed: 'error',
    Done: 'success',
    Processing: 'additional',
  },
  typeAppearance: {
    Payins: 'blue',
    Payouts: 'clear',
  },
  typeIcon: {
    Payins: 'payin',
    Payouts: 'payout',
  },
  deleteDialogConfig: {
    title: 'Delete report',
    text: 'Are you sure you want to delete this report?',
    size: 'm',
  },
} as const satisfies {
  columnData: TColumnData[];
  deleteDialogConfig: TModalConfigInput;
  statusAppearance: TReportStatusAppearance;
  typeAppearance: TReportTypeAppearance;
  typeIcon: TReportTypeIcon;
};
