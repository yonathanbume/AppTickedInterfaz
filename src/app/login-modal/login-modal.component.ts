import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { LoginComponent } from '../login/login.component';
@Component({
  selector: 'app-login-modal',
  imports: [],
  templateUrl: './login-modal.component.html',
  styleUrl: './login-modal.component.css'
})
export class LoginModalComponent  implements OnInit{
 constructor ( private ngmodal:MatDialog){}

 ngOnInit(): void {
   
 }
 openLoginModal(){
  this.ngmodal.open(LoginComponent,{
    width:'400px',
    height:'400px'
  });
 }
}
