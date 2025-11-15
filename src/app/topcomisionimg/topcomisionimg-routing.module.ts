import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TopcomisionimgPage } from './topcomisionimg.page';

const routes: Routes = [
  {
    path: '',
    component: TopcomisionimgPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TopcomisionimgPageRoutingModule {}
