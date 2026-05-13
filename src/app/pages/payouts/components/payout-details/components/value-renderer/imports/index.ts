import { DecimalPipe, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { BadgeComponent } from '@front/kit/badge';
import { DateTimeCellComponent } from '@front/table';

export const ValueRendererImports: Type<unknown>[] = [
  NgTemplateOutlet,
  DateTimeCellComponent,
  DecimalPipe,
  BadgeComponent,
];
