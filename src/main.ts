import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';
// import { TasksService } from './app/tasks/tasks.service';

// import { InjectionToken } from '@angular/core';
// export const SERVICE_TOKEN = new InjectionToken<TasksService>('token');
// bootstrapApplication(AppComponent, {
//   providers: [{ provide: SERVICE_TOKEN, useClass: TasksService }],
// }).catch((err) => console.error(err));
platformBrowserDynamic().bootstrapModule(AppModule);
// bootstrapApplication(AppComponent).catch((err) => console.error(err));
