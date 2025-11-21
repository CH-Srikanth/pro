import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { Product } from '../models/product.model';
import { Observable } from 'rxjs';



@Injectable({
  providedIn: 'root',
})


export class ProductService {

   private apiUrl = 'https://fakestoreapi.com/products'
   private http = inject(HttpClient);

getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

   getProductByID(id: number): Observable<Product>  {
    debugger;
     const url = `${this.apiUrl}/${id}`;
    console.log('Fetching product from:', url);
    return this.http.get<Product>(url);
  }

  AddProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product);
  }


}
