import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { VeimagenPageRoutingModule } from './veimagen-routing.module';

import { VeimagenPage } from './veimagen.page';
// import { SocialSharing } from '@awesome-cordova-plugins/social-sharing/ngx';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    VeimagenPageRoutingModule
  ],
  declarations: [VeimagenPage],
  // providers:[SocialSharing],
  schemas:[CUSTOM_ELEMENTS_SCHEMA]
})
export class VeimagenPageModule {}
