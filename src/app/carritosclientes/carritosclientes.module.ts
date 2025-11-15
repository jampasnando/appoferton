import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CarritosclientesPageRoutingModule } from './carritosclientes-routing.module';

import { CarritosclientesPage } from './carritosclientes.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CarritosclientesPageRoutingModule
  ],
  declarations: [CarritosclientesPage]
})
export class CarritosclientesPageModule {}
