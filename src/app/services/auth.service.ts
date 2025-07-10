import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../models/user';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class AuthService {
   private apiUrl = 'https://localhost:7249/';

  constructor(private http: HttpClient) {}

  register(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}User/Insert`, formData,{
      headers:{'enctype': 'multipart/form-data'}
    });
  }
   
  login(formData: FormData): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}User/Login`, formData,{
           headers:{'enctype': 'multipart/form-data'}
    });
  }
}
