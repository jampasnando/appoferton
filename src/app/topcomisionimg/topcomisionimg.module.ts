import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TopcomisionimgPageRoutingModule } from './topcomisionimg-routing.module';

import { TopcomisionimgPage } from './topcomisionimg.page';
// import { SocialSharing } from '@awesome-cordova-plugins/social-sharing/ngx';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TopcomisionimgPageRoutingModule
  ],
  declarations: [TopcomisionimgPage],
  // providers:[SocialSharing]
})
export class TopcomisionimgPageModule {}
