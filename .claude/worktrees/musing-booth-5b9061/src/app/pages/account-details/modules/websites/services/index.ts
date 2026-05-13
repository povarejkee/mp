import { HttpContext } from '@angular/common/http';
import { computed, inject, Injectable, Injector, Signal } from '@angular/core';
import { PortalAlertService } from '@core/services/portal-alert.service';
import { SHOW_ERROR_ALERT } from '@core/tokens/http-context.token';
import { DrawerService, TDrawerRef } from '@front/kit/drawer';
import { ModalService, TModalRef } from '@front/kit/modal';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { State, useState } from '@ngmd/utils/state';
import { Store, useStore } from '@ngmd/utils/store';
import { WebsitesState } from '@pages/account-details/modules/websites/state';

import { WebsitesApiHub } from '../api';
import { AddWebsiteModalComponent } from '../components/add-website-modal/add-website-modal.component';
import { DeleteWebsiteDialogComponent } from '../components/delete-website-dialog/delete-website-dialog.component';
import { WebsiteInfoComponent } from '../components/website-info/website-info.component';
import { IWebsite, IWebsiteResponse, IWebsites } from '../interfaces';
import { WebsitesStore } from '../store';
import { TQueryParams } from '../types';

@Injectable()
export class WebsitesService {
  private apiHub$: ApiHub<WebsitesApiHub> = useApiHub(WebsitesApiHub);
  private store: Store<WebsitesStore> = useStore(WebsitesStore);
  protected state: State<WebsitesState> = useState(WebsitesState);
  private alertService: PortalAlertService = inject(PortalAlertService);
  private modalService: ModalService = inject(ModalService);
  private drawerService: DrawerService = inject(DrawerService);
  private injector: Injector = inject(Injector);

  private addWebsiteModalRef: TModalRef = null;
  private deleteWebsiteModalRef: TModalRef = null;
  private siteDetailsDrawerRef: TDrawerRef = null;

  public isMoreLoading: Signal<boolean> = computed(() => {
    return this.apiHub$.getWebsites$.loading() && Boolean(this.store.continuationToken());
  });

  public getWebsites(isShowMore?: boolean): void {
    const continuationToken: string = this.store.continuationToken();
    const loadingFlag: keyof WebsitesState = !continuationToken ? 'isLoading' : 'isMoreLoading';

    this.state[loadingFlag].set(true);

    const queryParams: TQueryParams = {};

    if (continuationToken) {
      queryParams.continuationToken = continuationToken;
    }

    this.apiHub$.getWebsites$.send({
      urlOptions: {
        query: queryParams,
      },
      httpOptions: {
        context: new HttpContext().set(SHOW_ERROR_ALERT, isShowMore),
      },
      connect: {
        next: this.afterGetWebsites.bind(this),
        error: () => this.afterErrorGetWebsites(),
      },
    });
  }

  private afterGetWebsites(payload: IWebsites): void {
    const loadingFlag: keyof WebsitesState = !this.store.continuationToken()
      ? 'isLoading'
      : 'isMoreLoading';

    if (this.store.continuationToken()) {
      this.store.websites.update((data: IWebsite[]) => {
        return [...data, ...payload.webSites];
      });
    } else {
      this.store.websites.set(payload.webSites);
    }

    this.store.continuationToken.set(payload.continuationToken);
    this.state[loadingFlag].set(false);
  }

  private afterErrorGetWebsites(): void {
    const loadingFlag: keyof WebsitesState = !this.store.continuationToken()
      ? 'isLoading'
      : 'isMoreLoading';

    this.state[loadingFlag].set(false);
  }

  public getWebsite(id: string): void {
    this.apiHub$.getWebsite$.send({
      urlOptions: {
        params: { websiteId: id },
      },
      connect: {
        next: (response: IWebsiteResponse) => this.store.website.set(response.website),
      },
    });
  }

  public addWebsite(url: string): void {
    this.apiHub$.postWebsite$.send(
      { url },
      {
        connect: {
          next: this.afterAddWebsite.bind(this),
        },
      },
    );
  }

  private afterAddWebsite(response: IWebsiteResponse): void {
    this.store.websites.update(websites => [response.website, ...websites]);
    this.closeAddWebsiteModal();
    this.alertService.showSuccess({ text: 'Website added' });
  }

  public deleteWebsite(websiteId: string): void {
    this.apiHub$.deleteWebsite$.send({
      urlOptions: {
        params: {
          websiteId,
        },
      },
      connect: {
        next: this.afterDeleteWebsite.bind(this, websiteId),
      },
    });
  }

  private afterDeleteWebsite(websiteId: string): void {
    this.store.websites.update(websites => websites.filter(website => website.id !== websiteId));
    this.deleteWebsiteModalRef.close();
    this.alertService.showSuccess({ text: 'Website deleted' });
  }

  public openAddWebsiteModal(): void {
    this.addWebsiteModalRef = this.modalService.show(
      { component: AddWebsiteModalComponent, injector: this.injector },
      {
        title: 'Add website',
        text: 'Specify the websites where you intend to use the payment solution.',
        size: 'm',
      },
    );
  }

  public closeAddWebsiteModal(): void {
    this.addWebsiteModalRef?.close();
    this.addWebsiteModalRef = null;
  }

  public openDeleteWebsiteModal(websiteId: string): void {
    this.deleteWebsiteModalRef = this.modalService.show(
      { component: DeleteWebsiteDialogComponent, injector: this.injector, context: { websiteId } },
      {
        title: 'Are you sure you want to delete the website?',
        size: 'm',
      },
    );
  }

  public closeDeleteWebsiteModal(): void {
    this.deleteWebsiteModalRef?.close();
    this.deleteWebsiteModalRef = null;
  }

  public openSiteDetailsDrawer(): void {
    if (!this.siteDetailsDrawerRef) {
      this.siteDetailsDrawerRef = this.drawerService.show(
        { component: WebsiteInfoComponent, injector: this.injector },
        {
          isBackdropVisible: false,
          title: 'Site details',
          onIconClose: (): void => {
            this.state.selectedRow.set(null);
            this.closeSiteDetailsDrawer();
          },
        },
      );
    }
  }

  public closeSiteDetailsDrawer(): void {
    this.siteDetailsDrawerRef?.close();
    this.siteDetailsDrawerRef = null;
  }
}
