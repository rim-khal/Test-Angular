import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { ListResComponent } from './list-res/list-res.component';
import { AddResComponent } from './add-res/add-res.component';
import { UpdateResComponent } from './update-res/update-res.component';
import { DetailsResComponent } from './details-res/details-res.component';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ListResComponent,
    AddResComponent,
    UpdateResComponent,
    DetailsResComponent
  ],
  imports: [

    BrowserModule,

  
    AppRoutingModule,


    FormsModule,
    ReactiveFormsModule,
    HttpClientModule 

 
    
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
