import { HttpResponse } from '@angular/common/http';
import { DeleteRequest, GetRequest, useDelete, useGet } from '@ngmd/utils/http';

import { IReports } from '../interfaces';
import { TReportIdUrlOptions, TReportsUrlOptions } from '../types';

export class ReportsApiHub {
  public reports$: GetRequest<IReports, TReportsUrlOptions> = useGet('@/reports/list');
  public downloadReport$: GetRequest<HttpResponse<Blob>, TReportIdUrlOptions> =
    useGet('@/reports/{{reportId}}');
  public deleteReport$: DeleteRequest<TReportIdUrlOptions> = useDelete('@/reports/{{reportId}}');
}
