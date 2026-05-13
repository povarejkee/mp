import { DatePipe } from '@angular/common';
import { Type } from '@angular/core';
import { CebabCasePipe } from '@core/pipes/cebab-case.pipe';
import { BadgeComponent } from '@front/kit/badge';
import { AutoHintDirective, SkeletonDirective } from '@front/kit/common';
import { IconComponent } from '@front/kit/icon';
import { TooltipDirective } from '@front/kit/tooltip';
import { CopyDirective } from '@ngmd/utils/directives';

import { StatusAppearancePipe } from '../../../pipes/status-appearance.pipe';
import { StatusNamePipe } from '../../../pipes/status-name.pipe';

export const WebsiteInfoImports: Type<unknown>[] = [
  BadgeComponent,
  CopyDirective,
  DatePipe,
  StatusAppearancePipe,
  StatusNamePipe,
  CebabCasePipe,
  AutoHintDirective,
  SkeletonDirective,
  IconComponent,
  TooltipDirective,
];
