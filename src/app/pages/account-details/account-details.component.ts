import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { getDataFromDB } from '@ngmd/utils/db';

import { AccountDetailsDB } from './db';
import { AccountDetailsImports, AccountDetailsProviders } from './imports';
import { AccountDetailsService } from './services/account-details.service';

@Component({
  selector: 'ng-account-details',
  imports: AccountDetailsImports,
  providers: AccountDetailsProviders,
  templateUrl: './account-details.component.html',
  styleUrl: './account-details.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountDetailsComponent implements OnInit {
  private accountDetailsService: AccountDetailsService = inject(AccountDetailsService);

  protected readonly routes: Array<{ link: string; title: string }> = getDataFromDB(
    AccountDetailsDB,
    ['navigation'],
  );

  ngOnInit(): void {
    this.accountDetailsService.getAccountDetails();
  }
}
