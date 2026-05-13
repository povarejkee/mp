import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app/root/app';
import { appConfig } from './app/root/configs';

bootstrapApplication(AppComponent, appConfig).catch(err => console.error(err));
