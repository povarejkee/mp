import { IWebsite } from '../interfaces';

export class WebsitesState {
  public isLoading: boolean = false;
  public isMoreLoading: boolean = false;
  public isThresholdReached: boolean = false;
  public selectedRow: IWebsite = null;
}
