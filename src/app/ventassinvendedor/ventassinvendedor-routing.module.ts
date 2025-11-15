import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { VentassinvendedorPage } from './ventassinvendedor.page';

const routes: Routes = [
  {
    path: '',
    component: VentassinvendedorPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VentassinvendedorPageRoutingModule {}
