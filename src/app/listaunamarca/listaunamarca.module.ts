import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ListaunamarcaPageRoutingModule } from './listaunamarca-routing.module';

import { ListaunamarcaPage } from './listaunamarca.page';
// import { SocialSharing } from '@awesome-cordova-plugins/social-sharing/ngx';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ListaunamarcaPageRoutingModule
  ],
  declarations: [ListaunamarcaPage],
  // providers:[SocialSharing]
})
export class ListaunamarcaPageModule {}
