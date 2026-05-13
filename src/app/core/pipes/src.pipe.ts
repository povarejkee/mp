import { inject, Pipe, PipeTransform } from '@angular/core';
import { TImage } from '@core/types/src-pipe.types';
import { IConfig } from '@env/config';
import { InitializeState } from '@ngmd/utils/initializer';

@Pipe({
  name: 'src',
})
export class SrcPipe implements PipeTransform {
  private initializeState: InitializeState<IConfig> = inject(InitializeState);

  private get cdnHost(): string {
    return this.initializeState.config().CDN_HOST;
  }

  public transform(value: string, type: TImage): string {
    switch (type) {
      case 'banks': {
        return `${this.cdnHost}/storage/core/banks/${value}.svg`;
      }

      case 'base64': {
        return `data:image/png;base64, ${value}`;
      }

      case 'storage': {
        return `${this.cdnHost}/storage/${value}`;
      }

      case 'domains': {
        return `${this.cdnHost}/storage/domains/${value}`;
      }

      case 'flags': {
        return `${this.cdnHost}/storage/core/flags/${value?.toLocaleLowerCase()}.webp`;
      }

      default: {
        return value;
      }
    }
  }
}
