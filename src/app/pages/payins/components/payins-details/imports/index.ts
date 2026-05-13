import { DecimalPipe } from '@angular/common';
import { Type } from '@angular/core';
import { DetailsListComponent } from '@core/components/details-list/details-list.component';
import { BadgeComponent } from '@front/kit/badge';
import { SkeletonDirective } from '@front/kit/common';
import { CellTemplateDirective, DateTimeCellComponent } from '@front/table';

import { BankCellComponent } from '../../bank-cell/bank-cell.component';

export const PayinsDetailsImports: Type<unknown>[] = [
  // Angular
  DecimalPipe,

  // Libs
  DetailsListComponent,
  CellTemplateDirective,
  BadgeComponent,
  DateTimeCellComponent,
  SkeletonDirective,

  // App
  BankCellComponent,
];
