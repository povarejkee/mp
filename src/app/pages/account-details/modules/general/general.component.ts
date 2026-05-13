import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  Signal,
  viewChild,
} from '@angular/core';
import { ICanDeactivate } from '@core/interfaces/can-deactive.interface';
import { CountriesFeatureService } from '@features/countries/services/countries.feature.service';
import { Observable } from 'rxjs';

import { ContactInfoComponent } from './components/contact-info/contact-info.component';
import { GeneralImports, GeneralProviders } from './imports';

@Component({
  selector: 'ng-general',
  imports: GeneralImports,
  providers: GeneralProviders,
  templateUrl: './general.component.html',
  styleUrl: './general.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GeneralComponent implements OnInit, ICanDeactivate {
  private countriesService: CountriesFeatureService = inject(CountriesFeatureService);

  private contactInfoCmp: Signal<ContactInfoComponent> = viewChild(ContactInfoComponent);

  ngOnInit(): void {
    this.countriesService.getCountries();
  }

  public canDeactivate: () => Observable<boolean> | Promise<boolean> | boolean = () => {
    return this.contactInfoCmp().shouldDiscardChanges();
  };
}
