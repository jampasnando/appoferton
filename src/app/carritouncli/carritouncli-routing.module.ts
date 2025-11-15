import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CarritouncliPage } from './carritouncli.page';

const routes: Routes = [
  {
    path: '',
    component: CarritouncliPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CarritouncliPageRoutingModule {}
