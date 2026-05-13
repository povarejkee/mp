import { TG_PREFIX } from '@core/constants/telegram.constants';
import { MaskitoOptions, MaskitoPreprocessor } from '@maskito/core';
import { ElementState, MaskitoElement, SelectionRange } from '@maskito/core/src/lib/types';
import {
  maskitoCaretGuard,
  maskitoNumberOptionsGenerator,
  maskitoRemoveOnBlurPlugin,
} from '@maskito/kit';

import { TGeneratorOptions } from '../types/maskito.types';

export class MaskBuilder {
  private static readonly HEX: RegExp = /[0-9a-f]/;

  private static telegramPreprocessor: MaskitoPreprocessor = ({ elementState, data }) => {
    const { value, selection }: ElementState = elementState;

    if (!value) {
      return { elementState, data };
    }

    const cleanValue: string = value.replace(new RegExp(TG_PREFIX, 'g'), '');
    const finalValue: string = TG_PREFIX + cleanValue;

    const [from, to]: SelectionRange = selection ?? [0, 0];
    const shouldAddPrefix: boolean = !value.startsWith(TG_PREFIX);
    const shift: number = shouldAddPrefix ? TG_PREFIX.length : 0;

    const nextSelection: SelectionRange = [
      from + shift,
      to + shift,
    ];

    return {
      elementState: {
        value: finalValue,
        selection: nextSelection,
      },
      data,
    };
  };

  public static readonly lowercasePreprocessor: MaskitoPreprocessor = ({ elementState, data }) => ({
    elementState,
    data: data?.toLowerCase(),
  });

  public static numberMask(): MaskitoOptions {
    const baseOptions: MaskitoOptions = maskitoNumberOptionsGenerator({
      maximumFractionDigits: 2,
      decimalSeparator: '.',
      thousandSeparator: ' ',
      min: 0,
    });

    return {
      ...baseOptions,
      plugins: [
        ...(baseOptions.plugins ?? []),
        (element: MaskitoElement) => {
          const listener: () => void = (): void => {
            if (element.value.endsWith('.')) {
              element.value = element.value.slice(0, -1);
              element.dispatchEvent(new InputEvent('input'));
            }
          };

          element.addEventListener('blur', listener);

          return () => element.removeEventListener('blur', listener);
        },
      ],
    };
  }

  public static numberMaskWithPrefixPostfix(options: TGeneratorOptions): MaskitoOptions {
    const { prefix = '', postfix = '' }: TGeneratorOptions = options;

    const { plugins, ...numberOptions }: MaskitoOptions = maskitoNumberOptionsGenerator(options);

    return {
      ...numberOptions,
      plugins: [
        ...plugins,
        maskitoRemoveOnBlurPlugin(prefix + postfix),
        maskitoCaretGuard(value => [prefix?.length, value.length - postfix?.length]),
      ],
    };
  }

  public static uuidMask(): MaskitoOptions {
    return {
      mask: [
        ...Array.from({ length: 8 }, () => this.HEX),
        '-',
        ...Array.from({ length: 4 }, () => this.HEX),
        '-',
        ...Array.from({ length: 4 }, () => this.HEX),
        '-',
        ...Array.from({ length: 4 }, () => this.HEX),
        '-',
        ...Array.from({ length: 12 }, () => this.HEX),
      ],
      preprocessors: [this.lowercasePreprocessor],
    };
  }

  public static ibanMask(): MaskitoOptions {
    return {
      mask: /^[A-Za-z0-9]*$/,
      postprocessors: [
        ({ value, selection }): ElementState => ({
          value: value.toUpperCase(),
          selection,
        }),
      ],
    };
  }

  public static telegramMask(): MaskitoOptions {
    return {
      mask: /.*/,
      preprocessors: [this.telegramPreprocessor],
    };
  }

  public static noSpacesMask(): MaskitoOptions {
    return {
      mask: /^\S*$/,
    };
  }
}
