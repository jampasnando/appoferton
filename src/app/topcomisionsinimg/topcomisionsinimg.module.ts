import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TopcomisionsinimgPageRoutingModule } from './topcomisionsinimg-routing.module';

import { TopcomisionsinimgPage } from './topcomisionsinimg.page';
// import { SocialSharing } from '@awesome-cordova-plugins/social-sharing/ngx';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TopcomisionsinimgPageRoutingModule
  ],
  declarations: [TopcomisionsinimgPage],
  // providers:[SocialSharing]
})
export class TopcomisionsinimgPageModule {}
