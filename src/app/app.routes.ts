import { Routes } from '@angular/router';
import { Products } from './components/products/products';
import { ProductDetail } from './components/product-detail/product-detail';   
import { Addproduct } from './components/addproduct/addproduct';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { authGuard } from './Guards/auth-guard';

export const routes: Routes = [
  {path:'login',component:Login},
  {path:'register',component:Register},

   { 
    path: 'users', 
    canActivateChild: [authGuard],
    children: [ { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: Products },
  { path: 'product/:id', component: ProductDetail },
  {path: 'addProduct',component:Addproduct},
  { path: '**', redirectTo: 'products' } // Wildcard route for 404s 
  ]
  }
 
];