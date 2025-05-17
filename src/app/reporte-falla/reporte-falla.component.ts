import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { html2pdf} from 'html2pdf.js';
import { HomeComponent } from '../home/home.component';
@Component({
  selector: 'app-reporte-falla',
  imports: [ ReactiveFormsModule,FormsModule,CommonModule],
  templateUrl: './reporte-falla.component.html',
  styleUrl: './reporte-falla.component.css'
})
export class ReporteFallaComponent {
  ticketGenerado = false;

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
