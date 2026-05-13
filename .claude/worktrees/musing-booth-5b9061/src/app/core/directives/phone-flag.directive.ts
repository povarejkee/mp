import {
  Directive,
  effect,
  EffectRef,
  inject,
  Injector,
  OnInit,
  Signal,
  signal,
  untracked,
  WritableSignal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { AbstractControl, NgControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { AREA_CODES_BY_COUNTRY } from '@core/constants/areas-code.constants';
import { phoneBlacklist } from '@core/constants/phone-blacklist';
import { MaskitoOptions, maskitoTransform } from '@maskito/core';
import parsePhoneNumberFromString, { AsYouType, CountryCode, PhoneNumber } from 'libphonenumber-js';

@Directive({
  selector: '[ngPhoneFlag]',
  exportAs: 'ngPhoneFlag',
})
export class PhoneFlagDirective implements OnInit {
  // *inject
  private ngControl: NgControl = inject(NgControl, { self: true, optional: true });
  private injector: Injector = inject(Injector);

  // * props
  public maskPhoneNumber: MaskitoOptions = {
    mask: ({ value }) => {
      return this.maskPhoneNumberHandler(value);
    },
    overwriteMode: 'shift',
  };

  // * signal
  public countryCode: WritableSignal<string> = signal(null);
  private phoneValue: Signal<string>;

  // effects
  private syncMaskAndFlag: EffectRef = effect(() => {
    if (!this.phoneValue()) return;

    this.maskPhoneNumberHandler(this.phoneValue());

    const formattedValue: string = maskitoTransform(this.phoneValue(), this.maskPhoneNumber);

    if (formattedValue !== this.phoneValue()) {
      untracked(() => {
        this.ngControl.control.setValue(formattedValue, { emitEvent: true });
      });
    }
  });

  // * hooks
  ngOnInit(): void {
    this.ngControl.control.addValidators(this.phoneValidator());
    this.trackPhoneValue();
  }

  private trackPhoneValue(): void {
    this.phoneValue = toSignal(this.ngControl.control.valueChanges, {
      injector: this.injector,
      initialValue: this.ngControl.control.value,
    });
  }

  private phoneValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors => {
      if (!control.value) return { required: true };

      const digits: string = control.value?.replace(/\D/g, '');

      if (digits.length < 7) {
        return { minLength: 'Minimum 7 digits required' };
      }

      if (digits.length > 15) {
        return { maxLength: 'Maximum 15 digits allowed' };
      }

      const formatter: AsYouType = new AsYouType();
      formatter.input(control.value);

      const phone: PhoneNumber = parsePhoneNumberFromString(control.value);
      const possibleCountry: CountryCode = formatter.getCountry(); // код страны
      const isValid: boolean = phone?.isValid();

      if (phoneBlacklist.includes(possibleCountry)) {
        return { notSupported: 'Phone numbers from this country are not supported' };
      }

      if (!isValid) {
        return { invalidPhone: 'Enter a valid phone number' };
      }

      return null;
    };
  }

  private maskPhoneNumberHandler(value: string): (RegExp | string)[] {
    const raw: string = value.toString();
    const digits: string = raw.replace(/\D/g, '');

    if (!digits.length) {
      this.countryCode.set(null);

      return ['+', /\d/];
    }

    const formatter: AsYouType = new AsYouType();
    formatter.input(raw);

    const detectedCallingCode: string = formatter.getCallingCode();
    const possibleCountry: CountryCode = formatter.getCountry();

    // если у нас код 1 (США, Канада и др) и >= 4 символа ввели
    if (['1'].includes(detectedCallingCode) && digits.length >= 4 && !possibleCountry) {
      const areasCode: string = digits.substring(1, 4);
      const country: string = AREA_CODES_BY_COUNTRY[detectedCallingCode][Number(areasCode)] ?? null;

      this.countryCode.set(country);
    } else {
      const isBlackList: boolean = phoneBlacklist.includes(possibleCountry);

      this.countryCode.set(!isBlackList ? possibleCountry : null);
    }

    const template: string = formatter.getTemplate()?.trim() || ''.padStart(digits.length, 'x');
    const withPlus: string = '+' + template.slice(1) + 'x';

    return withPlus.split('').map(ch => (ch.toLowerCase() === 'x' ? /\d/ : ch));
  }
}
