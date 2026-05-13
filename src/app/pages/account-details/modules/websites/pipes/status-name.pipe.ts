import { Pipe, PipeTransform } from '@angular/core';
import { getDataFromDB } from '@ngmd/utils/db';

import { WebsitesDB } from '../db';
import { TWebsiteStatus } from '../enums';

@Pipe({
  name: 'statusName',
})
export class StatusNamePipe implements PipeTransform {
  private statusNameMap: Record<TWebsiteStatus, string> = getDataFromDB(WebsitesDB, [
    'statusNameMap',
  ]);

  transform(value: TWebsiteStatus): string {
    return this.statusNameMap[value] || 'Not Found';
  }
}
