import { HttpResponse } from '@angular/common/http';
import { DOCUMENT, inject, Injectable } from '@angular/core';
import { TWindowDocument, WINDOW } from '@ngmd/utils/injection';

@Injectable()
export class DownloadService {
  private window: TWindowDocument = inject(WINDOW);
  private document: Document = inject(DOCUMENT);

  public downloadCsv(response: HttpResponse<Blob>, fileName?: string): void {
    const { body, headers }: HttpResponse<Blob> = response;
    const { type }: Blob = body;

    const headerFilename: string = headers
      .get('Content-Disposition')
      ?.match(/filename=([^;]+)/)?.[1];
    const finalFilename: string = fileName || headerFilename;

    const blob: Blob = new Blob([body], { type });
    const fileUrl: string = this.window.URL.createObjectURL(blob);

    this.download(fileUrl, finalFilename);
  }

  public download(url: string, filename: string): void {
    const link$: HTMLAnchorElement = this.document.createElement('a');

    link$.setAttribute('href', url);
    link$.setAttribute('download', filename);

    link$.click();
    link$.remove();
  }
}
