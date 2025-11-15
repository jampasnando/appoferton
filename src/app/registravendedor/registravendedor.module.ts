import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RegistravendedorPageRoutingModule } from './registravendedor-routing.module';

import { RegistravendedorPage } from './registravendedor.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    RegistravendedorPageRoutingModule
  ],
  declarations: [RegistravendedorPage]
})
export class RegistravendedorPageModule {}
