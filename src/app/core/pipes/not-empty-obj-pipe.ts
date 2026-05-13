import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'notEmptyObj',
})
export class NotEmptyObjPipe implements PipeTransform {
  transform(value: object): boolean {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
      return false;
    }

    return Object.keys(value).length > 0;
  }
}
