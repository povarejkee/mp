import { InputSignal } from '@angular/core';

import { TDetailItem } from '../types';

export interface IDetailsListConfig<T = any> {
  data: InputSignal<T>;
  detailsData: InputSignal<TDetailItem[]>;
}
