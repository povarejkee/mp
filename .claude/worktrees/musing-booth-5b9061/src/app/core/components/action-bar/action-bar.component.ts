import { CurrencyPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
  Signal,
} from '@angular/core';
import { Store, useRootStore } from '@ngmd/utils/store';
import { IMainBalances, IPayinsBalance } from '@pages/main/interfaces';
import { TBalanceType } from '@pages/main/types';
import { RootStore } from '@store/root.store';

import { ActionBarImports, ActionBarProviders } from './imports';

type TPayinsBalances = { available: string; today: string };

@Component({
  selector: 'ng-action-bar',
  imports: ActionBarImports,
  providers: ActionBarProviders,
  templateUrl: './action-bar.component.html',
  styleUrl: './action-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActionBarComponent {
  public page: InputSignal<TBalanceType> = input.required();
  public appliedFiltersNumber: InputSignal<number> = input();
  public shrinkContent: InputSignal<boolean> = input(false);

  public createReport: OutputEmitterRef<void> = output();
  public openFilters: OutputEmitterRef<void> = output();

  private rootStore: Store<RootStore> = useRootStore();
  private currencyPipe: CurrencyPipe = inject(CurrencyPipe);

  protected payinsBalances: Signal<TPayinsBalances> = computed(() => {
    const balances: IPayinsBalance = this.rootStore.balances()?.payins;
    const currency: string = this.rootStore.balances()?.currency || 'EUR';

    return {
      today: this.formatBalance(balances?.netPayinsToday ?? 0, currency),
      available: this.formatBalance(balances?.availableBalance ?? 0, currency),
    };
  });

  protected payoutsBalance: Signal<string> = computed(() => {
    const balances: IMainBalances = this.rootStore.balances();
    const currency: string = this.rootStore.balances()?.currency || 'EUR';

    return this.formatBalance(balances?.payouts ?? 0, currency || 'EUR');
  });

  private formatBalance(balance: number, currency: string): string {
    const formatted: string = this.currencyPipe.transform(
      balance,
      currency,
      'symbol',
      '1.2-2',
      'en-US',
    );

    return formatted.replace(/(\.\d+)/, '<span class="fraction">$1</span>');
  }
}
