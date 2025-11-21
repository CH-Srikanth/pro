import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { RegisterForm,RegisterResponse } from '../../models/RegisterForm';
import { environment as en } from '../../../environments/environment';
import { loginModel,LoginResponse } from '../../models/login.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})

export class AuthService {
private  http=inject(HttpClient);
private baseUrl = en.apiUrl;

  constructor() {}


  login(LoginModel: loginModel):Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/auth/login`, { LoginModel });
  }
//  loginModel-> This defines the request body structure What your frontend sends to the backend
// LoginResponse-> This defines the response body structure What your backend returns to the frontend
//The <LoginResponse> is a TypeScript generic that tells Angular:"Hey, I expect the server response to match the LoginResponse interface structure"

  register(registerForm: RegisterForm):Observable<RegisterResponse>  {
    return this.http.post<RegisterResponse>(`${this.baseUrl}/auth/register`, { registerForm });
  }

  setToken(token:string):void{
    localStorage.setItem('authToken',token);
  }

  getToken(): string | null {
    return localStorage.getItem('authToken');
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    console.log('Auth token:', !!token);
    return !!token;
  }


}
