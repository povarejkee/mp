import { ChangeDetectionStrategy, Component, output, OutputEmitterRef } from '@angular/core';
import { TColumnData } from '@front/table';
import { getDataFromDB } from '@ngmd/utils/db';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { State, useState } from '@ngmd/utils/state';
import { Store, useStore } from '@ngmd/utils/store';
import { WebsitesState } from '@pages/account-details/modules/websites/state';

import { WebsitesApiHub } from '../../api';
import { WebsitesDB } from '../../db';
import { IWebsite } from '../../interfaces';
import { WebsitesStore } from '../../store';
import { WebsitesImports } from './imports';

@Component({
  selector: 'ng-websites-table',
  imports: WebsitesImports,
  templateUrl: './websites-table.component.html',
  styleUrls: ['./websites-table.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WebsitesTableComponent {
  public rowClick: OutputEmitterRef<IWebsite> = output<IWebsite>();
  public rowDelete: OutputEmitterRef<string> = output<string>();
  public scrollDown: OutputEmitterRef<void> = output();

  protected apiHub$: ApiHub<WebsitesApiHub> = useApiHub(WebsitesApiHub);
  protected store: Store<WebsitesStore> = useStore(WebsitesStore);
  protected state: State<WebsitesState> = useState(WebsitesState);

  protected columnData: TColumnData[] = getDataFromDB(WebsitesDB, ['columnData']);

  protected onDeleteClick(website: IWebsite): void {
    this.rowDelete.emit(website.id);
  }

  protected thresholdReached(isThresholdReached: boolean): void {
    this.state.isThresholdReached.set(isThresholdReached);
  }
}
