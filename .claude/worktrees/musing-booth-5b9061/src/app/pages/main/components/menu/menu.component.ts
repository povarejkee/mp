import { BreakpointObserver } from '@angular/cdk/layout';
import { CurrencyPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  OnDestroy,
  OnInit,
  Renderer2,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { BP } from '@core/constants/breakpoints.constants';
import { EnUserRole } from '@core/enums/user-role.enum';
import { ICurrentUser } from '@core/interfaces/current-user.interface';
import { BrowserStorage, useBrowserStorage } from '@ngmd/utils/browser-storage';
import { getDataFromDB } from '@ngmd/utils/db';
import { TWindowDocument, WINDOW } from '@ngmd/utils/injection';
import { Store, useRootStore } from '@ngmd/utils/store';
import { MainDB } from '@pages/main/db';
import { IMainBalances, IStorage } from '@pages/main/interfaces';
import { TAppMenuItem, TBalanceType } from '@pages/main/types';
import { AppAuthService } from '@root/services/app-auth.service';
import { RootStore } from '@store/root.store';

import { MenuImports, MenuProviders } from './imports';

@Component({
  selector: 'ng-menu',
  imports: MenuImports,
  providers: MenuProviders,
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.test-env]': 'isTestEnvironment.value',
  },
})
export class MenuComponent implements OnInit, OnDestroy {
  // * Injections
  private window: TWindowDocument = inject(WINDOW);
  private destroyRef: DestroyRef = inject(DestroyRef);
  private breakpointObserver: BreakpointObserver = inject(BreakpointObserver);
  private elementRef: ElementRef = inject(ElementRef);
  private renderer: Renderer2 = inject(Renderer2);
  private currencyPipe: CurrencyPipe = inject(CurrencyPipe);
  private router: Router = inject(Router);
  protected appAuthService: AppAuthService = inject(AppAuthService);

  // * Stores
  protected rootStore: Store<RootStore> = useRootStore();
  private browserStorage: BrowserStorage<IStorage> = useBrowserStorage();

  // * Props
  protected expanded: WritableSignal<boolean> = signal(true);
  protected isTest: boolean = this.browserStorage.get('isTestEnvironment', {
    storage: 'sessionStorage',
  });
  protected isTestEnvironment: FormControl = new FormControl(this.isTest);

  protected menuItems: Signal<TAppMenuItem[]> = computed(() => {
    const currentUser: ICurrentUser = this.rootStore.currentUser();

    if (!currentUser) {
      return [];
    }

    const isAdmin: boolean = currentUser.role === EnUserRole.ADMIN;
    const itemsKey: keyof typeof MainDB = isAdmin ? 'adminMenuItems' : 'supportMenuItems';
    const items: TAppMenuItem[] = getDataFromDB(MainDB, [itemsKey]);

    return this.getBadgesInfo(items, this.rootStore.balances());
  });

  protected currency: Signal<string> = computed(() => {
    return this.rootStore.balances()?.currency;
  });

  private unlistenClickOutside: () => void;

  // * Hooks
  ngOnInit(): void {
    this.initIsTestControlListener();
    this.initBreakpointObserver();
    this.initClickOutsideListener();
  }

  ngOnDestroy(): void {
    this.unlistenClickOutside();
  }

  // * Methods
  protected toggleExpanded(): void {
    this.expanded.update(val => !val);
  }

  private getBadgesInfo(items: TAppMenuItem[], balances: IMainBalances): TAppMenuItem[] {
    const ROUTES_WITH_BADGES: string[] = ['payins', 'payouts'];

    return items.map(item => {
      if (ROUTES_WITH_BADGES.includes(item.link)) {
        return {
          ...item,
          badgeText: this.getBadgeInfo(balances, item.meta.balanceType),
        };
      }

      return item;
    });
  }

  private getBadgeInfo(balances: IMainBalances, type: TBalanceType): string {
    const balance: number =
      type === 'payouts' ? balances?.[type] : balances?.[type].availableBalance;

    return this.currencyPipe.transform(balance ?? 0, this.currency(), 'symbol', '1.2-2');
  }

  private initIsTestControlListener(): void {
    this.isTestEnvironment.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(val => this.onIsTestChange(val));
  }

  protected onIsTestChange(isChecked: boolean): void {
    this.rootStore.isTestEnvironment.set(isChecked);
    this.browserStorage.set('isTestEnvironment', isChecked, { storage: 'sessionStorage' });
    this.window.location.reload();
  }

  private initBreakpointObserver(): void {
    this.breakpointObserver
      .observe([BP.laptop])
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(result => {
        this.expanded.set(!result.matches);
      });
  }

  private initClickOutsideListener(): void {
    this.unlistenClickOutside = this.renderer.listen(
      'document',
      'click',
      event => {
        const isTablet: boolean = this.breakpointObserver.isMatched(BP.laptop);
        const clickedOutside: boolean = !this.elementRef.nativeElement.contains(event.target);

        if (isTablet && clickedOutside && this.expanded()) {
          this.expanded.set(false);
        }
      },
      { capture: true },
    );
  }

  protected onSignOut(): void {
    this.router.navigate(['/logout'], { skipLocationChange: true });
  }
}
