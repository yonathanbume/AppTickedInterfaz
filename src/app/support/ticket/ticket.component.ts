import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { html2pdf} from 'html2pdf.js';
@Component({
  selector: 'app-ticket',
  imports: [FormsModule,ReactiveFormsModule,CommonModule],
  templateUrl: './ticket.component.html',
  styleUrl: './ticket.component.css'
})

export class TicketComponent {

ticket = {
    numero: 'TCK-2025-001',
    cliente: 'Jonathan Bustinza',
    fecha: new Date().toLocaleDateString(),
    productos: [
      { nombre: 'Autoparte A', cantidad: 2, precio: 50 },
      { nombre: 'Autoparte B', cantidad: 1, precio: 80 }
    ]
  };

  get total(): number {
    return this.ticket.productos.reduce((sum, p) => sum + p.cantidad * p.precio, 0);
  }

  descargarPDF() {
    const element = document.getElementById('ticket');
    html2pdf().from(element).save('ticket.pdf');
  }
 
}
