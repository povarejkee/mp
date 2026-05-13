import { ChangeDetectionStrategy, Component, input, InputSignal } from '@angular/core';

import { DetailsContentBase } from './directives/details-content-base.directive';
import { DetailsListImports } from './imports';
import { TDetailItem } from './types';

@Component({
  selector: 'ui-details-list',
  imports: DetailsListImports,
  templateUrl: './details-list.component.html',
  styleUrl: './details-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DetailsListComponent<T = any> extends DetailsContentBase {
  public detailsData: InputSignal<TDetailItem[]> = input.required<TDetailItem[]>();
  public data: InputSignal<T> = input.required<T>();
}
