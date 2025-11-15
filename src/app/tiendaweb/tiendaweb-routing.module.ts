import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TiendawebPage } from './tiendaweb.page';

const routes: Routes = [
  {
    path: '',
    component: TiendawebPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TiendawebPageRoutingModule {}
