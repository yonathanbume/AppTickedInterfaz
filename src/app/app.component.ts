import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReporteFallaComponent } from './reporte-falla/reporte-falla.component';
import { HomeComponent } from './home/home.component';
import { CabeceraComponent } from './header/cabecera/cabecera.component';
import { PiePaginaComponent } from './footer/pie-pagina/pie-pagina.component';
import { ReactiveFormsModule } from '@angular/forms';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CabeceraComponent,PiePaginaComponent,ReactiveFormsModule ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Ticked';
}
