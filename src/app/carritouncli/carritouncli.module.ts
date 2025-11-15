import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CarritouncliPageRoutingModule } from './carritouncli-routing.module';

import { CarritouncliPage } from './carritouncli.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CarritouncliPageRoutingModule
  ],
  declarations: [CarritouncliPage]
})
export class CarritouncliPageModule {}
