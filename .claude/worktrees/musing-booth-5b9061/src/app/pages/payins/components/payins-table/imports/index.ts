import { DecimalPipe } from '@angular/common';
import { Type } from '@angular/core';
import { RowLoaderComponent } from '@core/components/table/components/row-loader/row-loader.component';
import { ScrollThresholdDirective } from '@core/directives/scroll-threshold.directive';
import { NotEmptyObjPipe } from '@core/pipes/not-empty-obj-pipe';
import { BadgeComponent } from '@front/kit/badge';
import {
  CellTemplateDirective,
  CopyCellComponent,
  DateTimeCellComponent,
  HintCellComponent,
  LogoBankCellComponent,
  TableBodyComponent,
  TableComponent,
} from '@front/table';
import { BankIconPipe } from '@pages/payins/pipes/bank-icon.pipe';
import { InfiniteScrollDirective } from 'ngx-infinite-scroll';

export const PayinsTableImports: Type<unknown>[] = [
  // * Angular
  DecimalPipe,

  // * Libs
  InfiniteScrollDirective,
  TableComponent,
  TableBodyComponent,
  CellTemplateDirective,
  DateTimeCellComponent,
  CopyCellComponent,
  HintCellComponent,
  LogoBankCellComponent,
  BadgeComponent,

  // * App
  BankIconPipe,
  RowLoaderComponent,
  NotEmptyObjPipe,
  ScrollThresholdDirective,
];
