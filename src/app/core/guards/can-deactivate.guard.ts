import { CanDeactivateFn } from '@angular/router';
import { ICanDeactivate } from '@core/interfaces/can-deactive.interface';

export const canDeactivateGuard: CanDeactivateFn<ICanDeactivate> = (component: ICanDeactivate) => {
  if (!('canDeactivate' in component)) {
    throw new Error('The component must implement the ICanDeactivate interface');
  }

  return component.canDeactivate();
};
