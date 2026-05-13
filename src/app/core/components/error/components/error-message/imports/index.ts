import { Type } from '@angular/core';
import { ButtonComponent } from '@front/kit/button';
import { ScrollbarComponent } from '@front/kit/scrollbar';
import { TooltipDirective } from '@front/kit/tooltip';
import { CopyDirective } from '@ngmd/utils/directives';

export const ErrorMessageImports: Type<unknown>[] = [
  ButtonComponent,
  ScrollbarComponent,
  TooltipDirective,
  CopyDirective,
];
