import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'getFirst',
})
export class GetFirstPipe implements PipeTransform {
  transform<T>(value: T | T[]): T {
    if (Array.isArray(value)) {
      return value[0];
    }

    return value;
  }
}
