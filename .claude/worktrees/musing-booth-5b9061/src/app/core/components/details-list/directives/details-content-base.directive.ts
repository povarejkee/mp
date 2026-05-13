import { AfterContentInit, contentChildren, Directive, Signal, TemplateRef } from '@angular/core';
import { CellTemplateDirective } from '@front/table';

@Directive()
export class DetailsContentBase implements AfterContentInit {
  public templatesQuery: Signal<readonly CellTemplateDirective[]> =
    contentChildren(CellTemplateDirective);

  protected templatesMap: Map<string, TemplateRef<unknown>> = new Map();

  ngAfterContentInit(): void {
    this.initTemplatesMap();
  }

  private initTemplatesMap(): void {
    if (this.templatesQuery().length > 0) {
      this.templatesQuery().forEach((cellTemplate: CellTemplateDirective) => {
        this.templatesMap.set(cellTemplate.field(), cellTemplate.templateRef);
      });
    }
  }
}
