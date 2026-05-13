import { DatePipe } from '@angular/common';
import { Type } from '@angular/core';
import { RowLoaderComponent } from '@core/components/table/components/row-loader/row-loader.component';
import { BadgeComponent } from '@front/kit/badge';
import { AutoHintDirective } from '@front/kit/common';
import { ScrollThresholdDirective } from '@core/directives/scroll-threshold.directive';
import { IconComponent } from '@front/kit/icon';
import { TooltipDirective } from '@front/kit/tooltip';
import {
  ActionCellComponent,
  CellTemplateDirective,
  CopyCellComponent,
  TableBodyComponent,
  TableComponent,
} from '@front/table';
import { CopyDirective } from '@ngmd/utils/directives';
import { InfiniteScrollDirective } from 'ngx-infinite-scroll';

import { StatusAppearancePipe } from '../../../pipes/status-appearance.pipe';
import { StatusNamePipe } from '../../../pipes/status-name.pipe';

export const WebsitesImports: Type<unknown>[] = [
  DatePipe,
  InfiniteScrollDirective,
  CopyDirective,
  StatusAppearancePipe,
  StatusNamePipe,
  AutoHintDirective,
  TableComponent,
  TableBodyComponent,
  CopyCellComponent,
  BadgeComponent,
  TooltipDirective,
  IconComponent,
  CellTemplateDirective,
  ActionCellComponent,
  RowLoaderComponent,
  ScrollThresholdDirective,
];
