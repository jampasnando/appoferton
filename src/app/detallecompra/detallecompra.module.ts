import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DetallecompraPageRoutingModule } from './detallecompra-routing.module';

import { DetallecompraPage } from './detallecompra.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DetallecompraPageRoutingModule
  ],
  declarations: [DetallecompraPage]
})
export class DetallecompraPageModule {}
