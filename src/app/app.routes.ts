
import { ReporteFallaComponent } from './reporte-falla/reporte-falla.component';
import { AppComponent } from './app.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ListComponent } from './support/list/list.component';
import { LoginComponent } from './login/login.component';
import { ServiciosComponent } from './servicios/servicios.component';
import { SpecialityComponent } from './speciality/speciality.component';
import { LoginModalComponent } from './login-modal/login-modal.component';

export const routes: Routes = [
  {
    path: 'Home',
    component: HomeComponent,
    children: [
      {
        //ruta pa la lista
        path: 'soporte',
        loadChildren: () => import('./support/support.module')
          .then(m => m.SupportModule)
      },
      //ruta para listar usuarios
       {
        path: 'usuarios',
        loadChildren: () => import('./usuarios/usuarios.module')
          .then(m => m.UsuariosModule)
      },
      {
        path: 'ticket',
        component: ReporteFallaComponent,
      },
      {
        path: 'Dashboard',
        component: DashboardComponent,

      },
      {
        path: 'billing',
        loadChildren:()=>import('./billing/billing.module').then(m=>m.BillingModule)
      }
    ]
  },
  {
    path:'login',
    component:LoginModalComponent
  },
  {
    path:'servicio',
    component: ServiciosComponent
  },
  {
    path:'spam',
    component: SpecialityComponent
  },
  // Redirección por defecto a Home
  { path: '', redirectTo: '/Home', pathMatch: 'full' },
  // Ruta para manejar errores (opcional)
  { path: '**', redirectTo: '/Home' }
];