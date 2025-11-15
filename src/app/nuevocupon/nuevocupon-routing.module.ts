import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { NuevocuponPage } from './nuevocupon.page';

const routes: Routes = [
  {
    path: '',
    component: NuevocuponPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class NuevocuponPageRoutingModule {}
