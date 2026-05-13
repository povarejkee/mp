import { Pipe, PipeTransform } from '@angular/core';
import { TBadgeAppearance } from '@front/kit/badge';
import { getDataFromDB } from '@ngmd/utils/db';
import { ReportsDB } from '@pages/reports/db';
import { TReportStatus } from '@pages/reports/interfaces';
import { TReportStatusAppearance } from '@pages/reports/types';

@Pipe({
  name: 'reportStatusAppearance',
})
export class ReportStatusAppearancePipe implements PipeTransform {
  private statusAppearanceMap: TReportStatusAppearance = getDataFromDB(ReportsDB, [
    'statusAppearance',
  ]);

  transform(value: TReportStatus): TBadgeAppearance {
    return this.statusAppearanceMap[value] || 'clear';
  }
}
