import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TiendawebPageRoutingModule } from './tiendaweb-routing.module';

import { TiendawebPage } from './tiendaweb.page';
// import { SocialSharing } from '@awesome-cordova-plugins/social-sharing/ngx';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TiendawebPageRoutingModule
  ],
  declarations: [TiendawebPage],
  // providers:[SocialSharing]

})
export class TiendawebPageModule {}
