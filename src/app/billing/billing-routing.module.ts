import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WebServiceComponent } from './web-service/web-service.component';

const routes: Routes = [
  { path:'',
    component:WebServiceComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BillingRoutingModule { }
