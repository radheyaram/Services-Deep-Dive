import { NgModule } from '@angular/core';
import { AppComponent } from './app.component';
import { TasksComponent } from './tasks/tasks.component';
import { BrowserModule } from '@angular/platform-browser';
import { TasksService } from './tasks/tasks.service';
import { SELECT_OPTION_TOKEN, SelectOption } from './tasks/task.model';

@NgModule({
  declarations: [AppComponent],
  imports: [TasksComponent, BrowserModule],
  bootstrap: [AppComponent],
  providers: [
    TasksService,
    { provide: SELECT_OPTION_TOKEN, useValue: SelectOption },
  ],
})
export class AppModule {}
