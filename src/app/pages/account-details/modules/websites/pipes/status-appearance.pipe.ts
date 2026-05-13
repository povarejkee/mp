import { Pipe, PipeTransform } from '@angular/core';
import { TBadgeAppearance } from '@front/kit/badge';
import { getDataFromDB } from '@ngmd/utils/db';

import { WebsitesDB } from '../db';
import { TWebsiteStatus } from '../enums';

@Pipe({
  name: 'statusAppearance',
})
export class StatusAppearancePipe implements PipeTransform {
  private statusAppearanceMap: Record<TWebsiteStatus, TBadgeAppearance> = getDataFromDB(
    WebsitesDB,
    ['statusAppearanceMap'],
  );

  transform(value: TWebsiteStatus): TBadgeAppearance {
    return this.statusAppearanceMap[value] || 'clear';
  }
}
