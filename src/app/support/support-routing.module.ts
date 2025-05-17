import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListComponent } from './list/list.component';
import { TicketComponent } from '../support/ticket/ticket.component';

const routes: Routes = [
     { path: '', component:ListComponent},
     { path: 'ticket', component:TicketComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SupportRoutingModule { }
