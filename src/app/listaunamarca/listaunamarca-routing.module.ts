import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ListaunamarcaPage } from './listaunamarca.page';

const routes: Routes = [
  {
    path: '',
    component: ListaunamarcaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ListaunamarcaPageRoutingModule {}
