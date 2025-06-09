import { Component, OnInit } from '@angular/core';
import { DataService } from '../services/data.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { from } from 'rxjs';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
@Component({
  selector: 'app-servicios',
  imports: [ReactiveFormsModule,FormsModule,CommonModule,MatTableModule],
  templateUrl: './servicios.component.html',
  styleUrl: './servicios.component.css'
})
export class ServiciosComponent implements OnInit {
//declaration on array type List void
  listaDtoService:any[]=[];
  servicioSeleccionado: string = '';
//creamos un constructor para realizar la Inyecion
constructor( private servicioService: DataService){}
  ngOnInit(): void {
    this.servicioService.getServices().subscribe(data=>{
        console.log('Respuesta del servicio:', data);
        this.listaDtoService=data;
      });
     
      
  }
}


