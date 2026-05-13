import {
  ChangeDetectionStrategy,
  Component,
  computed,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { Store, useStore } from '@ngmd/utils/store';
import { WebsitesApiHub } from '@pages/account-details/modules/websites/api';

import { IWebsite } from '../../interfaces';
import { WebsitesStore } from '../../store';
import { WebsiteInfoImports } from './imports';

@Component({
  selector: 'ng-website-info',
  imports: WebsiteInfoImports,
  templateUrl: './website-info.component.html',
  styleUrls: ['./website-info.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WebsiteInfoComponent {
  private store: Store<WebsitesStore> = useStore(WebsitesStore);
  protected apiHub$: ApiHub<WebsitesApiHub> = useApiHub(WebsitesApiHub);

  protected website: Signal<IWebsite> = computed(() => this.store.website());
  protected tooltipText: WritableSignal<string> = signal('Copy');

  private timeout: NodeJS.Timeout = null;

  protected setCopied(): void {
    if (this.timeout) {
      clearTimeout(this.timeout);
    }

    this.tooltipText.set('Copied');

    this.timeout = setTimeout(() => {
      this.tooltipText.set('Copy');
    }, 1000);
  }
}
