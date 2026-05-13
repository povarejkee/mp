import { TColumnData } from '@front/table';

export const InvoicesDB = {
  columnData: [
    {
      title: 'Document name',
      field: 'documentName',
      width: 280,
    },
    {
      title: 'Billing period',
      field: 'billingPeriod',
      width: 280,
    },
    {
      title: 'File upload date',
      field: 'fileUploadDate',
      width: 344,
    },
    {
      title: '',
      field: 'action',
      align: 'right',
      width: 56,
    },
  ],
} as const satisfies {
  columnData: TColumnData[];
};
