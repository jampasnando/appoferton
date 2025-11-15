import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SaldosPageRoutingModule } from './saldos-routing.module';

import { SaldosPage } from './saldos.page';
// import { SocialSharing } from '@awesome-cordova-plugins/social-sharing/ngx';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SaldosPageRoutingModule
  ],
  declarations: [SaldosPage],
  // providers:[SocialSharing]
})
export class SaldosPageModule {}
