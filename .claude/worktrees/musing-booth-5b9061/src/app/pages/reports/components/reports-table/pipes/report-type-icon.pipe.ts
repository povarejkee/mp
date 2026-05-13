import { Pipe, PipeTransform } from '@angular/core';
import { getDataFromDB } from '@ngmd/utils/db';
import { ReportsDB } from '@pages/reports/db';
import { TReportType } from '@pages/reports/interfaces';
import { TReportTypeIcon } from '@pages/reports/types';

@Pipe({
  name: 'reportTypeIcon',
})
export class ReportTypeIconPipe implements PipeTransform {
  private typeIconMap: TReportTypeIcon = getDataFromDB(ReportsDB, ['typeIcon']);

  transform(value: TReportType): TReportTypeIcon[keyof TReportTypeIcon] {
    return this.typeIconMap[value];
  }
}
