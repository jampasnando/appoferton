import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TopcomisionsinimgPage } from './topcomisionsinimg.page';

const routes: Routes = [
  {
    path: '',
    component: TopcomisionsinimgPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TopcomisionsinimgPageRoutingModule {}
