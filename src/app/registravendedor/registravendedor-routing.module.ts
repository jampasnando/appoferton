import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RegistravendedorPage } from './registravendedor.page';

const routes: Routes = [
  {
    path: '',
    component: RegistravendedorPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RegistravendedorPageRoutingModule {}
