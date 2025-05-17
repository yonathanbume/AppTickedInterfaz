import { Component, OnInit } from '@angular/core';
import { TService } from '../models/tservice.model';
import { TSpeciality } from '../models/tspeciality.model';
import { DataService } from '../services/data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent  implements OnInit{

  services: TService[] = [];
  tickets: TSpeciality[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
  
    this.dataService.getServices().subscribe(data => this.services = data);
    alert("seguirprocesando informacion")
  }
}
