import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SaldoslinkPageRoutingModule } from './saldoslink-routing.module';

import { SaldoslinkPage } from './saldoslink.page';
// import { SocialSharing } from '@awesome-cordova-plugins/social-sharing/ngx';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SaldoslinkPageRoutingModule
  ],
  declarations: [SaldoslinkPage],
  // providers:[SocialSharing]
})
export class SaldoslinkPageModule {}
