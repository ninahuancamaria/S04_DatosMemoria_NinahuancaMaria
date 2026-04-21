import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';   // ← necesario para [(ngModel)]

import { AppComponent } from './app.component';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    FormsModule          // ← habilita ngModel en los templates
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
