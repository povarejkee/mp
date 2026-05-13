import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { OverrideErrorStrategyService } from '@core/modules/form/services/override-error-strategy.service';
import { FormValidators } from '@front/form/common';
import { updateTreeValidity } from '@ngmd/utils/form';
import { ApiHub, useApiHub } from '@ngmd/utils/http';
import { Store, useStore } from '@ngmd/utils/store';

import { WebsitesApiHub } from '../../api';
import { IWebsite } from '../../interfaces';
import { WebsitesService } from '../../services';
import { WebsitesStore } from '../../store';
import { AddWebsiteModalImports, AddWebsiteModalProviders } from './imports';

@Component({
  selector: 'ng-add-website-modal',
  imports: AddWebsiteModalImports,
  providers: AddWebsiteModalProviders,
  templateUrl: './add-website-modal.component.html',
  styleUrls: ['./add-website-modal.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddWebsiteModalComponent implements OnInit {
  protected apiHub$: ApiHub<WebsitesApiHub> = useApiHub(WebsitesApiHub);
  private store: Store<WebsitesStore> = useStore(WebsitesStore);
  private service: WebsitesService = inject(WebsitesService);
  private fb: FormBuilder = inject(FormBuilder);
  protected overrideErrorStrategyService: OverrideErrorStrategyService = inject(
    OverrideErrorStrategyService,
  );

  protected form: FormGroup;

  ngOnInit(): void {
    this.initControl();
  }

  private initControl(): void {
    this.form = this.fb.group({
      url: [
        '',
        [
          Validators.required,
          FormValidators.pattern({
            pattern:
              /^(https:\/\/)(?!www\.)([\da-z](?:[\da-z-]{0,61}[\da-z])?\.){1,126}([\da-z](?:[\da-z-]{0,61}[\da-z])?)(\/.*)?$/,
            message: 'Enter a valid website URL (e.g., https://example.com)',
          }),
          this.alreadyExistsValidator(),
        ],
      ],
    });
  }

  protected onAdd(): void {
    if (this.form.invalid) {
      this.showControlErrors();

      return;
    }

    const trimmedValue: string = this.form
      .get('url')
      .value.trim()
      .replace(/(\/)*$/, '');

    this.service.addWebsite(trimmedValue);
  }

  private alreadyExistsValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors => {
      const value: string = control.value;

      if (!value) {
        return null;
      }

      const websites: IWebsite[] = this.store.websites();
      const trimmedValue: string = value.trim().replace(/(\/)*$/, '');

      if (websites.some(website => website.url === trimmedValue)) {
        return { alreadyExists: true };
      }

      return null;
    };
  }

  private showControlErrors(): void {
    this.overrideErrorStrategyService.setError();
    updateTreeValidity(this.form);
  }
}
