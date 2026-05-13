import { Type } from '@angular/core';
import { SrcPipe } from '@core/pipes/src.pipe';
import { SafeImgComponent } from '@front/kit/safe-img';
import { DefaultValuePipe } from '@ngmd/utils/pipes';

export const BankCellImports: Type<unknown>[] = [SafeImgComponent, DefaultValuePipe, SrcPipe];
