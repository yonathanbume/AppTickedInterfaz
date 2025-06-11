import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { TService } from '../models/tservice.model';
import { TSpeciality } from '../models/tspeciality.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  //declaramos  un atributo
private apiUrl = 'https://localhost:7249/'; // cambia por tu URL real
 //declaramos un contructor  en cual inyectamos una objeto de HttpClient
  constructor(private http: HttpClient) {}

  getServices(): Observable<TService[]> {
    return this.http.get<any>(`${this.apiUrl}Service/GetAll`).pipe(map(response=>response.listDtoService));
  }
  getSpecialities(): Observable<TSpeciality[]> {
    return this.http.get<any>(`${this.apiUrl}Speciality/GetAll`).pipe(map(response=>response.listDtoSpeciality));
  }
}
