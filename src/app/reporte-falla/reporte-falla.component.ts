import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { html2pdf} from 'html2pdf.js';
import { HomeComponent } from '../home/home.component';
import { DataService } from '../services/data.service';
@Component({
  selector: 'app-reporte-falla',
  imports: [ ReactiveFormsModule,FormsModule,CommonModule],
  templateUrl: './reporte-falla.component.html',
  styleUrl: './reporte-falla.component.css'
})
export class ReporteFallaComponent {
  ticketGenerado = false;
   //declaration on array type List void
     listaDtoService:any[]=[];
     servicioSeleccionado: any;
     //servicioSeleccionado: string = '';
   //creamos un constructor para realizar la Inyecion
   constructor( private servicioService: DataService){}
     ngOnInit(): void {
       this.servicioService.getServices().subscribe(data=>{
           console.log('Respuesta del servicio:', data);
           this.listaDtoService=data;
         });   
     }
  ticket: any = {
    numero: 'TCK-' + Math.floor(Math.random() * 10000),
    nombre: '',
    servicio: '',
    descripcion: '',
    fecha: new Date().toLocaleDateString()
  };

  generarTicket() {
    this.ticketGenerado = true;
  }

  descargarPDF() {
    const element = document.getElementById('ticket-pdf');
    html2pdf().from(element).save(`Reporte_${this.ticket.numero}.pdf`);
  }
}
