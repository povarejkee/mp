import { IPayinDetails, IPayins, TBank } from '@pages/payins/interfaces';

export class PayinsStore {
  public continuationToken: string = null;
  public payins: IPayins = null;
  public banks: TBank[] = null;
  public payinDetails: IPayinDetails = null;
}
