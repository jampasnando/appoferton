import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { VeimagenPage } from './veimagen.page';

const routes: Routes = [
  {
    path: '',
    component: VeimagenPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VeimagenPageRoutingModule {}
