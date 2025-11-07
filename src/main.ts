import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from '@core/config/app.config';
import { AppShellComponent } from '@core/layout/app-shell/app-shell.component';

bootstrapApplication(AppShellComponent, appConfig)
  .catch((err) => console.error(err));
