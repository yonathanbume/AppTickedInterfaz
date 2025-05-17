import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { TService } from '../models/tservice.model';
import { TSpeciality } from '../models/tspeciality.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {
private apiUrl = 'https://localhost:7249/Service'; // cambia por tu URL real

  constructor(private http: HttpClient) {}

  getServices(): Observable<TService[]> {
    return this.http.get<TService[]>(`${this.apiUrl}/GetAll`);
  }

  getSpecialities(): Observable<TSpeciality[]> {
    return this.http.get<TSpeciality[]>(`${this.apiUrl}/tspeciality`);
  }
}
