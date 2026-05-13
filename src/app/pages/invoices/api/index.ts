import { HttpResponse } from '@angular/common/http';
import { GetRequest, useGet } from '@ngmd/utils/http';

import { Invoices } from '../interfaces';
import { TDownloadInvoiceUrlOptions } from '../types';

export class InvoicesApiHub {
  public invoices$: GetRequest<Invoices> = useGet('@/invoices');

  public downloadInvoice$: GetRequest<HttpResponse<Blob>, TDownloadInvoiceUrlOptions> = useGet(
    (_, urlOptions) => `@${urlOptions.params.downloadUrl.substring(4)}`,
  );
}
