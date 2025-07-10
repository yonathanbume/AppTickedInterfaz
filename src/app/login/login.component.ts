import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, Validators,FormBuilder  } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { AuthService } from '../../../src/app/services/auth.service';
import { MatDialogRef } from '@angular/material/dialog';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    MatInputModule,
    MatCardModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    CommonModule
    ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
 loginForm : FormGroup;
  constructor(private fb: FormBuilder,private authService:AuthService,private dialogRef: MatDialogRef<LoginComponent> ) {
    this.loginForm = this.fb.group({
      email:['',[Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }
  ngOnInit(): void {
    this.onSubmit();
  }
  onSubmit(){
    if(this.loginForm.valid){
      const formData=new FormData();
      formData.append('Emailusuario',this.loginForm.controls['email'].value);
      formData.append('idpassword',this.loginForm.controls['password'].value);
      this.authService.login(formData).subscribe(rpt=>console.log(rpt));
      this.dialogRef.close();
    }

  }

}