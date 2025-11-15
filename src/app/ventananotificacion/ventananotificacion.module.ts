import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { VentananotificacionPageRoutingModule } from './ventananotificacion-routing.module';

import { VentananotificacionPage } from './ventananotificacion.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    VentananotificacionPageRoutingModule
  ],
  declarations: [VentananotificacionPage]
})
export class VentananotificacionPageModule {}
