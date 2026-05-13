import { CurrencyPipe, NgTemplateOutlet } from '@angular/common';
import { Provider, Type } from '@angular/core';
import { ShowForRolesDirective } from '@core/directives/show-for-roles.directive';
import { ButtonComponent } from '@front/kit/button';
import { IconComponent } from '@front/kit/icon';
import { TooltipDirective } from '@front/kit/tooltip';
import { ConditionPipe, EqualPipe } from '@ngmd/utils/pipes';

export const ActionBarImports: Type<unknown>[] = [
  // * Angular
  NgTemplateOutlet,

  // * App
  ShowForRolesDirective,

  // * Internal libs
  ButtonComponent,
  IconComponent,
  TooltipDirective,
  EqualPipe,
  ConditionPipe,
];

export const ActionBarProviders: Provider[] = [CurrencyPipe];
