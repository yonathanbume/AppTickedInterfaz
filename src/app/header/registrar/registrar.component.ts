import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user';
@Component({
  selector: 'app-registrar',
  imports: [CommonModule,ReactiveFormsModule,FormsModule],
  templateUrl: './registrar.component.html',
  styleUrl: './registrar.component.css'
})
export class RegistrarComponent {
 user: User = { email: '', password: '', firstName: '', surName: '' };

  constructor(private authService: AuthService) {}

  onRegister() {
    this.authService.register(this.user).subscribe(
      res => console.log('Usuario registrado', res),
      err => console.error('Error al registrar', err)
    );
  }
}
