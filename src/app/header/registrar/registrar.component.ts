import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user';
import { first } from 'rxjs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { validateHorizontalPosition } from '@angular/cdk/overlay';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
@Component({
  selector: 'app-registrar',
  imports: [CommonModule, ReactiveFormsModule, FormsModule,MatFormFieldModule],
  templateUrl: './registrar.component.html',
  styleUrl: './registrar.component.css'
})
export class RegistrarComponent {
   private emailPattern: any = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form:FormGroup;
constructor( private formBuilder:FormBuilder, private authService:AuthService,
  private dialogRef: MatDialogRef<RegistrarComponent>,private snackBar: MatSnackBar  ){
  this.form=this.formBuilder.group({
    firstName:['',Validators.required],
    surName:['',Validators.required],
   //email:['',Validators.required],
    email:['',[Validators.required,Validators.email,Validators.minLength(5),Validators.pattern(this.emailPattern)]],

    password:['',Validators.required]
  });
}
onRegister(){
  if(this.form.valid){
    const formData=new FormData();
    formData.append('dtoUser.firstName',this.form.controls['firstName'].value);
    formData.append('dtoUser.surName',this.form.controls['surName'].value);
    formData.append('dtoUser.email',this.form.controls['email'].value);
    formData.append('dtoUser.password',this.form.controls['password'].value);
    this.authService.register(formData).subscribe(rpt=>console.log(rpt));
     this.snackBar.open('SE HA REGISTRADO DE FORMA CORRECTA', 'Cerrar', {
      duration: 3000,
      verticalPosition: 'top',
      horizontalPosition: 'center',
    });
    this.dialogRef.close();
  }
}
}
