import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { VentassinvendedorPageRoutingModule } from './ventassinvendedor-routing.module';

import { VentassinvendedorPage } from './ventassinvendedor.page';
// import { SocialSharing } from '@awesome-cordova-plugins/social-sharing/ngx';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    VentassinvendedorPageRoutingModule
  ],
  declarations: [VentassinvendedorPage],
  // providers:[SocialSharing]
})
export class VentassinvendedorPageModule {}
