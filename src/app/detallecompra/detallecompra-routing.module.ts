import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DetallecompraPage } from './detallecompra.page';

const routes: Routes = [
  {
    path: '',
    component: DetallecompraPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DetallecompraPageRoutingModule {}
