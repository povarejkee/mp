import { EnSupportTopic } from '../enums';

export const SupportWidgetDB = {
  adminTopics: [
    {
      label: EnSupportTopic.ApiCredentialsIntegration,
      value: EnSupportTopic.ApiCredentialsIntegration,
    },
    { label: EnSupportTopic.GeneralInformation, value: EnSupportTopic.GeneralInformation },
    { label: EnSupportTopic.Websites, value: EnSupportTopic.Websites },
    { label: EnSupportTopic.FasterPayment, value: EnSupportTopic.FasterPayment },
    { label: EnSupportTopic.Payins, value: EnSupportTopic.Payins },
    { label: EnSupportTopic.Payouts, value: EnSupportTopic.Payouts },
    { label: EnSupportTopic.Reports, value: EnSupportTopic.Reports },
    { label: EnSupportTopic.Other, value: EnSupportTopic.Other },
  ],
  supportTopics: [
    { label: EnSupportTopic.Payins, value: EnSupportTopic.Payins },
    { label: EnSupportTopic.Payouts, value: EnSupportTopic.Payouts },
    { label: EnSupportTopic.Other, value: EnSupportTopic.Other },
  ],
} as const;
