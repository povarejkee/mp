import { TBadgeAppearance } from '@front/kit/badge';
import { TColumnData } from '@front/table';

import { TWebsiteStatus, WebsiteStatusMap } from '../enums';

export const WebsitesDB = {
  columnData: [
    {
      title: 'Url',
      field: 'url',
      width: 300,
    },
    {
      title: 'Date added',
      field: 'createdDate',
      width: 117,
    },
    {
      title: 'Service ID',
      field: 'id',
      width: 343,
    },
    {
      title: 'Approval Status',
      field: 'status',
      width: 134,
    },
    {
      title: null,
      field: 'actions',
      width: 56,
    },
  ],
  statusAppearanceMap: {
    [WebsiteStatusMap.declined]: 'error',
    [WebsiteStatusMap.approved]: 'success',
    [WebsiteStatusMap.processing]: 'additional',
    [WebsiteStatusMap.needAction]: 'caution',
  },
  statusNameMap: {
    [WebsiteStatusMap.declined]: 'Declined',
    [WebsiteStatusMap.approved]: 'Approved',
    [WebsiteStatusMap.processing]: 'Processing',
    [WebsiteStatusMap.needAction]: 'Needs Action',
  },
} as const satisfies {
  columnData: TColumnData[];
  statusAppearanceMap: Record<TWebsiteStatus, TBadgeAppearance>;
  statusNameMap: Record<TWebsiteStatus, string>;
};
