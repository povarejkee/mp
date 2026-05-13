import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { useApiHub } from '@ngmd/utils/http';
import { State, useState } from '@ngmd/utils/state';
import { Store, useStore } from '@ngmd/utils/store';

import { InvoicesApiHub } from './api';
import { InvoicesImports, InvoicesProviders } from './imports';
import { InvoicesService } from './services';
import { InvoicesState } from './state';
import { InvoicesStore } from './store';

@Component({
  selector: 'ng-invoices',
  imports: InvoicesImports,
  providers: InvoicesProviders,
  templateUrl: './invoices.component.html',
  styleUrl: './invoices.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InvoicesComponent implements OnInit {
  protected service: InvoicesService = inject(InvoicesService);
  protected apiHub$: InvoicesApiHub = useApiHub(InvoicesApiHub);
  protected store: Store<InvoicesStore> = useStore(InvoicesStore);
  protected state: State<InvoicesState> = useState(InvoicesState);

  ngOnInit(): void {
    this.service.getInvoices();
  }

  protected onScrollDown(): void {
    const continuationToken: string = this.store.invoices()?.continuationToken;

    if (continuationToken && !this.service.isMoreLoading()) {
      this.service.getInvoices(continuationToken);
    }
  }

  protected showMore(): void {
    const continuationToken: string = this.store.invoices()?.continuationToken;
    const isShowMore: boolean = true;

    if (continuationToken && !this.service.isMoreLoading()) {
      this.service.getInvoices(continuationToken, isShowMore);
    }
  }
}
