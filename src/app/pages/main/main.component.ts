import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Store, useRootStore } from '@ngmd/utils/store';
import { MainService } from '@pages/main/services/main.service';
import { RootStore } from '@store/root.store';

import { MainImports, MainProviders } from './imports';

@Component({
  selector: 'ng-main',
  imports: MainImports,
  providers: MainProviders,
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainComponent implements OnInit {
  protected rootStore: Store<RootStore> = useRootStore();
  protected mainService: MainService = inject(MainService);

  ngOnInit(): void {
    this.mainService.init();
  }
}
