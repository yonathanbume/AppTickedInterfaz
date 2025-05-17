import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PiePaginaComponent } from './pie-pagina/pie-pagina.component';

const routes: Routes = [
  {path:'',
   component: PiePaginaComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FooterRoutingModule { }
