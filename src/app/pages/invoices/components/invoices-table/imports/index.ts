import { Type } from '@angular/core';
import { RowLoaderComponent } from '@core/components/table/components/row-loader/row-loader.component';
import { ScrollThresholdDirective } from '@core/directives/scroll-threshold.directive';
import { NormalizeIsoDatePipe } from '@core/pipes/normalize-iso-date.pipe';
import { IconComponent } from '@front/kit/icon';
import { TooltipDirective } from '@front/kit/tooltip';
import {
  CellTemplateDirective,
  DateTimeCellComponent,
  TableBodyComponent,
  TableComponent,
} from '@front/table';
import { InfiniteScrollDirective } from 'ngx-infinite-scroll';

export const InvoicesTableImports: Type<unknown>[] = [
  InfiniteScrollDirective,
  TooltipDirective,
  IconComponent,
  TableComponent,
  TableBodyComponent,
  CellTemplateDirective,
  DateTimeCellComponent,
  RowLoaderComponent,
  ScrollThresholdDirective,
  NormalizeIsoDatePipe,
];
