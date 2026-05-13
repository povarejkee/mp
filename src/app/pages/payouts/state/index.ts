import { TPayout } from '../interfaces';

export class PayoutsState {
  public isLoading: boolean = false;
  public isMoreLoading: boolean = false;
  public selectedRow: TPayout = null;
  public isThresholdReached: boolean = false;
}
