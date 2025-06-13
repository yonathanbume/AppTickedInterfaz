import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { LoginComponent } from '../../login/login.component';
import { User } from '../../models/user';
import { AuthService } from '../../services/auth.service';
import { RegistrarComponent } from '../registrar/registrar.component';
@Component({
  selector: 'app-cabecera',
  imports: [RouterModule, LoginComponent],
  templateUrl: './cabecera.component.html',
  styleUrl: './cabecera.component.css'
})
export class CabeceraComponent  implements OnInit{
 user: User = { email: '', password: '', firstName: '', surName: '' };
 constructor ( private ngmodal:MatDialog, private authService: AuthService ){}
 
  ngOnInit(): void {
    
  }
  openLoginModal(){
   this.ngmodal.open(LoginComponent,{
     width:'400px',
     height:'400px'
   });

  }
  
    onRegister() {
     /* this.authService.register(this.user).subscribe(
        res => console.log('Usuario registrado', res),
        err => console.error('Error al registrar', err)
      );*/
      this.ngmodal.open(RegistrarComponent,{
        width:'500px',
        height:'500px'
      });
    }
}
