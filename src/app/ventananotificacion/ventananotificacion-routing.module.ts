import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { VentananotificacionPage } from './ventananotificacion.page';

const routes: Routes = [
  {
    path: '',
    component: VentananotificacionPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VentananotificacionPageRoutingModule {}
