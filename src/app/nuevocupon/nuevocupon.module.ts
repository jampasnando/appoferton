import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { NuevocuponPageRoutingModule } from './nuevocupon-routing.module';

import { NuevocuponPage } from './nuevocupon.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NuevocuponPageRoutingModule
  ],
  declarations: [NuevocuponPage]
})
export class NuevocuponPageModule {}
