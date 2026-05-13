import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { AutoHintDirective } from '@front/kit/common';
import { TooltipDirective } from '@front/kit/tooltip';
import { DefaultValuePipe } from '@ngmd/utils/pipes';

export const DetailsListImports: Type<unknown>[] = [
  // angular
  NgTemplateOutlet,

  // libs
  DefaultValuePipe,
  TooltipDirective,
  AutoHintDirective,
];
