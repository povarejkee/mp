import { TPayin } from '../interfaces';

export class PayinsState {
  public selectedRow: TPayin = null;
  public isPayinsLoading: boolean = false;
  public isPayinsMoreLoading: boolean = false;
  public isThresholdReached: boolean = false;
  public isErrorGetPayins: boolean = false;
}
