import { CurrencyPipe } from '@angular/common';
import { Provider, Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { SrcPipe } from '@core/pipes/src.pipe';
import { FormToggleComponent } from '@front/form/form-toggle';
import { AutoHintDirective } from '@front/kit/common';
import { IconComponent } from '@front/kit/icon';
import { MenuComponent } from '@front/kit/menu';
import { TooltipDirective } from '@front/kit/tooltip';

export const MenuImports: Type<unknown>[] = [
  // * Angular
  ReactiveFormsModule,

  // * Internal libs
  MenuComponent,
  FormToggleComponent,
  IconComponent,
  IconComponent,
  TooltipDirective,

  // * App
  SrcPipe,
  AutoHintDirective,
] as const;

export const MenuProviders: Provider[] = [CurrencyPipe];
