import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CarritosclientesPage } from './carritosclientes.page';

const routes: Routes = [
  {
    path: '',
    component: CarritosclientesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CarritosclientesPageRoutingModule {}
