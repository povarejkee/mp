import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'cebabCase',
})
export class CebabCasePipe implements PipeTransform {
  transform(value: string): string {
    if (!value) {
      return '';
    }

    // TODO: add spaces support for multiple words
    return value
      .replace(/([A-Z])/g, '-$1')
      .replace(/^-+/, '')
      .toLowerCase();
  }
}
