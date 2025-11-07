import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { AppShellComponent } from '@core/layout/app-shell/app-shell.component';
import { config } from '@core/config/app.config.server';

const bootstrap = (context: BootstrapContext) =>
    bootstrapApplication(AppShellComponent, config, context);

export default bootstrap;
