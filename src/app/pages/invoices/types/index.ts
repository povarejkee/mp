import { UrlOptions } from '@ngmd/utils/http';

export type TInvoicesQueryParams = { continuationToken?: string };
export type TDownloadInvoiceUrlOptions = UrlOptions<{ downloadUrl: string }>;
