import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'signingKeyMask',
})
export class SigningKeyMaskPipe implements PipeTransform {
  transform(value: string, shouldMask: boolean): string {
    if (!value || !shouldMask) {
      return value;
    }

    const last4Digits: string = value.slice(-4);
    const maskedNumber: string = last4Digits.padStart(value.length, '*');

    return maskedNumber;
  }
}
