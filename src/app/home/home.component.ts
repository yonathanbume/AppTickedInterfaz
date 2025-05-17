import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { AppComponent } from '../app.component';
import { ReporteFallaComponent } from '../reporte-falla/reporte-falla.component';
import { DashboardComponent } from '../dashboard/dashboard.component';


@Component({
  selector: 'app-home',
  imports: [RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
