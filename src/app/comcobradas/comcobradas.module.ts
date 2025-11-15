import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ComcobradasPageRoutingModule } from './comcobradas-routing.module';

import { ComcobradasPage } from './comcobradas.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ComcobradasPageRoutingModule
  ],
  declarations: [ComcobradasPage]
})
export class ComcobradasPageModule {}
