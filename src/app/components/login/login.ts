import { Component } from '@angular/core';
import { FormGroup, Validators, FormBuilder,ReactiveFormsModule } from '@angular/forms';
import { Register } from '../register/register';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../Services/authService/auth-service';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,Register,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',

})
export class Login {
  LoginForm: FormGroup;
 isLoginMode: boolean = false;
 showPassword = false;
 private authservice =inject(AuthService);
private router=inject(Router);
  constructor(private fb: FormBuilder) {

    this.LoginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      Password: ['', Validators.required]

    })
  }

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
  }


  
  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
  console.log(this.LoginForm.value);
  const formdata=this.LoginForm.value;

  this.authservice.login(formdata).subscribe({
    next:(res)=>{
      this.authservice.setToken(res.token);
      console.log('Login response:',res);
      this.router.navigate(['/products']);
    },
    error:(err)=>{
      console.error('Login error:',err);
    }
  });
  }


}
