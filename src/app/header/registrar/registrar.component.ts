import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user';
import { first } from 'rxjs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { validateHorizontalPosition } from '@angular/cdk/overlay';
@Component({
  selector: 'app-registrar',
  imports: [CommonModule, ReactiveFormsModule, FormsModule,MatFormFieldModule],
  templateUrl: './registrar.component.html',
  styleUrl: './registrar.component.css'
})
export class RegistrarComponent {
 /* user: User = { email: '', password: '', firstName: '', surName: '' };
  constructor(private authService: AuthService,) { }

  onRegister() {
    const formData = new FormData();
    //representacion de DtoUser
    formData.append('dto.firstName', this.user.firstName ?? '');
    formData.append('dto.surName', this.user.surName ?? '');
    formData.append('dto.email', this.user.email ?? '');
    formData.append('dto.password', this.user.password);
    console.log("los valores son los siguientes",formData.entries());
    //utilizamos el for date 
    this.authService.register(formData).subscribe({
      next:res => console.log('Usuario registrado', res),
      error: err => console.error('Error al registrar', err
      )}

    );
  }
*/
//creamos  el contructor y le inyectamos dos clases 
form:FormGroup;
constructor( private formBuilder:FormBuilder, private authService:AuthService ){
  this.form=this.formBuilder.group({
    firstName:['',Validators.required],
    surName:['',Validators.required],
    email:['',Validators.required],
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
  }
}
}
