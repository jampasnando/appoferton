import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ComcobradasPage } from './comcobradas.page';

const routes: Routes = [
  {
    path: '',
    component: ComcobradasPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ComcobradasPageRoutingModule {}
