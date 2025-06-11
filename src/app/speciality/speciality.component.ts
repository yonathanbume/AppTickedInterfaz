import { Component, OnInit } from '@angular/core';
import  {DataService} from '../services/data.service'
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-speciality',
  imports: [ CommonModule,MatTableModule,FormsModule],
  templateUrl: './speciality.component.html',
  styleUrl: './speciality.component.css'
})
export class SpecialityComponent implements OnInit {
 specialitySeleccionado: string = '';
 //creacion de un array vacio
  listDtoSpeciality:any[]=[];
 //creacion de un constructor  para realiazar la inyeccion de dependencia
  constructor( private servicoDataSpeciality :DataService ){}
 ngOnInit(): void {
   this.servicoDataSpeciality.getSpecialities().subscribe(data=>{
    this.listDtoSpeciality=data;
    console.log(data);
   });
 }
}
