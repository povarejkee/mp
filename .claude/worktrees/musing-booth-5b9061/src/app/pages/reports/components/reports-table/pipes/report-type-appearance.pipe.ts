import { Pipe, PipeTransform } from '@angular/core';
import { TBadgeAppearance } from '@front/kit/badge';
import { getDataFromDB } from '@ngmd/utils/db';
import { ReportsDB } from '@pages/reports/db';
import { TReportType } from '@pages/reports/interfaces';
import { TReportTypeAppearance } from '@pages/reports/types';

@Pipe({
  name: 'reportTypeAppearance',
})
export class ReportTypeAppearancePipe implements PipeTransform {
  private typeAppearanceMap: TReportTypeAppearance = getDataFromDB(ReportsDB, ['typeAppearance']);

  transform(value: TReportType): TBadgeAppearance {
    return this.typeAppearanceMap[value] || 'clear';
  }
}
