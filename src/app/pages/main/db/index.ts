import { TAppMenuItem } from '../types';

export const MainDB = {
  adminMenuItems: [
    {
      title: 'Credentials',
      link: 'credentials',
      icon: 'supervisor_account',
    },
    {
      title: 'Account details',
      link: 'account-details',
      icon: 'company_details',
    },
    {
      title: 'Payins',
      link: 'payins',
      icon: 'payin',
      meta: {
        balanceType: 'payins',
      },
    },
    {
      title: 'Payouts',
      link: 'payouts',
      icon: 'payout',
      meta: {
        balanceType: 'payouts',
      },
    },
    {
      title: 'Reports',
      link: 'reports',
      icon: 'reports',
    },
    {
      title: 'Invoices',
      link: 'invoices',
      icon: 'draft',
    },
  ],
  supportMenuItems: [
    {
      title: 'Payins',
      link: 'payins',
      icon: 'payin',
      meta: {
        balanceType: 'payins',
      },
    },
    {
      title: 'Payouts',
      link: 'payouts',
      icon: 'payout',
      meta: {
        balanceType: 'payouts',
      },
    },
  ],
} as const satisfies {
  adminMenuItems: TAppMenuItem[];
  supportMenuItems: TAppMenuItem[];
};
