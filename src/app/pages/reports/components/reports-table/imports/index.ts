import { DecimalPipe } from '@angular/common';
import { Type } from '@angular/core';
import { RowLoaderComponent } from '@core/components/table/components/row-loader/row-loader.component';
import { ScrollThresholdDirective } from '@core/directives/scroll-threshold.directive';
import { BadgeComponent } from '@front/kit/badge';
import { IconComponent } from '@front/kit/icon';
import { LoaderComponent } from '@front/kit/loader';
import { TooltipDirective } from '@front/kit/tooltip';
import {
  CellTemplateDirective,
  DateTimeCellComponent,
  TableBodyComponent,
  TableComponent,
} from '@front/table';
import { DefaultValuePipe, EqualPipe } from '@ngmd/utils/pipes';
import { InfiniteScrollDirective } from 'ngx-infinite-scroll';

import { ReportStatusAppearancePipe } from '../pipes/report-status-appearance.pipe';
import { ReportTypeAppearancePipe } from '../pipes/report-type-appearance.pipe';
import { ReportTypeIconPipe } from '../pipes/report-type-icon.pipe';

export const ReportsTableImports: Type<unknown>[] = [
  // * Angular
  DecimalPipe,

  // * Libs
  InfiniteScrollDirective,

  // * Custom libs
  TooltipDirective,
  BadgeComponent,
  IconComponent,
  EqualPipe,
  TableComponent,
  TableBodyComponent,
  DateTimeCellComponent,
  CellTemplateDirective,
  LoaderComponent,

  // * App
  RowLoaderComponent,
  DefaultValuePipe,
  ReportStatusAppearancePipe,
  ReportTypeAppearancePipe,
  ReportTypeIconPipe,
  ScrollThresholdDirective,
];
