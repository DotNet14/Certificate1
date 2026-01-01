import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { License } from './app/license/license';

bootstrapApplication(License, appConfig)
  .catch((err) => console.error(err));
