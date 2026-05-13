import { DecimalPipe } from '@angular/common';
import { Type } from '@angular/core';
import { RowLoaderComponent } from '@core/components/table/components/row-loader/row-loader.component';
import { DelayedIfDirective } from '@core/directives/delayed-if.directive';
import { ScrollThresholdDirective } from '@core/directives/scroll-threshold.directive';
import { NotEmptyObjPipe } from '@core/pipes/not-empty-obj-pipe';
import { BadgeComponent } from '@front/kit/badge';
import {
  CellTemplateDirective,
  CopyCellComponent,
  DateTimeCellComponent,
  HintCellComponent,
  TableBodyComponent,
  TableComponent,
  TableFiltersComponent,
} from '@front/table';
import { DefaultValuePipe, EqualPipe } from '@ngmd/utils/pipes';
import { InfiniteScrollDirective } from 'ngx-infinite-scroll';

export const PayoutsTableImports: Type<unknown>[] = [
  CellTemplateDirective,
  DecimalPipe,
  EqualPipe,
  DefaultValuePipe,
  NotEmptyObjPipe,
  HintCellComponent,
  DateTimeCellComponent,
  InfiniteScrollDirective,
  DelayedIfDirective,
  TableComponent,
  CopyCellComponent,
  BadgeComponent,
  DateTimeCellComponent,
  RowLoaderComponent,
  CellTemplateDirective,
  TableBodyComponent,
  TableFiltersComponent,
  ScrollThresholdDirective,
];
