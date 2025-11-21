import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar';
import { Login } from "./components/login/login";
import {authGuard} from './Guards/auth-guard';
import { authinterceptorInterceptor } from './Services/interceptor/authinterceptor-interceptor';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, Login],  
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  protected readonly title = signal('Angular SSR Test Application');
  
}