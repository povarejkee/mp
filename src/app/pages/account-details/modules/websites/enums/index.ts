export const WebsiteStatusMap = {
  approved: 'Approved',
  processing: 'Processing',
  declined: 'Declined',
  needAction: 'NeedAction',
} as const;

export type TWebsiteStatus = (typeof WebsiteStatusMap)[keyof typeof WebsiteStatusMap];
