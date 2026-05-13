import { ChangeDetectionStrategy, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { State, useState } from '@ngmd/utils/state';
import { Store, useStore } from '@ngmd/utils/store';
import { WebsitesState } from '@pages/account-details/modules/websites/state';
import { WebsitesStore } from '@pages/account-details/modules/websites/store';

import { WebsitesApiHub } from './api';
import { WebsitesImports, WebsitesProviders } from './imports';
import { IWebsite } from './interfaces';
import { WebsitesService } from './services';

@Component({
  selector: 'ng-websites',
  imports: WebsitesImports,
  providers: WebsitesProviders,
  templateUrl: './websites.component.html',
  styleUrl: './websites.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WebsitesComponent implements OnInit, OnDestroy {
  protected apiHub$: ApiHub<WebsitesApiHub> = useApiHub(WebsitesApiHub);
  protected service: WebsitesService = inject(WebsitesService);
  protected state: State<WebsitesState> = useState(WebsitesState);
  protected store: Store<WebsitesStore> = useStore(WebsitesStore);

  ngOnInit(): void {
    this.service.getWebsites();
  }

  ngOnDestroy(): void {
    this.service.closeSiteDetailsDrawer();
  }

  protected showMore(): void {
    if (!this.state.isMoreLoading()) {
      const isShowMore: boolean = true;

      this.service.getWebsites(isShowMore);
    }
  }

  protected onAddWebsite(): void {
    this.service.openAddWebsiteModal();
  }

  protected onScrollDown(): void {
    const isMoreLoading: boolean = this.state.isMoreLoading();
    const continuationToken: string = this.store.continuationToken();

    if (continuationToken && !isMoreLoading) {
      this.service.getWebsites();
    }
  }

  protected onRowClick(website: IWebsite): void {
    this.service.getWebsite(website.id);
    this.service.openSiteDetailsDrawer();
    this.state.selectedRow.set(website);
  }

  protected onRowDelete(id: string): void {
    this.service.openDeleteWebsiteModal(id);
  }
}
