import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MODAL_DATA, TModalData } from '@front/kit/modal';
import { ApiHub, useApiHub } from '@ngmd/utils/http';

import { WebsitesApiHub } from '../../api';
import { WebsitesService } from '../../services';
import { DeleteWebsiteDialogImports } from './imports';

@Component({
  selector: 'ng-delete-website-dialog',
  imports: DeleteWebsiteDialogImports,
  templateUrl: './delete-website-dialog.component.html',
  styleUrls: ['./delete-website-dialog.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeleteWebsiteDialogComponent {
  protected apiHub$: ApiHub<WebsitesApiHub> = useApiHub(WebsitesApiHub);
  private service: WebsitesService = inject(WebsitesService);
  private data: TModalData<{ websiteId: string }> = inject(MODAL_DATA);

  protected onConfirm(): void {
    this.service.deleteWebsite(this.data.payload.websiteId);
  }

  protected onCancel(): void {
    this.data.close();
  }
}
