import { HttpContextToken } from '@angular/common/http';
import { FormGroup } from '@angular/forms';

export const SHOW_ERROR_ALERT = new HttpContextToken<boolean>(() => true);
export const VALIDATION_FORM = new HttpContextToken<FormGroup>(() => null);
