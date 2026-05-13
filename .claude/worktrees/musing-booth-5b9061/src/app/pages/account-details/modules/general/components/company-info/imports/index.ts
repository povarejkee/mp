import { DatePipe } from '@angular/common';
import { Type } from '@angular/core';
import { SrcPipe } from '@core/pipes/src.pipe';
import { NotificationComponent } from '@front/kit/notification';

export const CompanyInfoImports: Type<unknown>[] = [
  DatePipe,
  SrcPipe,
  NotificationComponent,
] as const;
