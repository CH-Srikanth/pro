import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../Services/product-service';
import { Product } from '../../models/product.model';
import { Subscription } from 'rxjs';
import { ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';

  @Component({
    standalone: true,
    selector: 'app-product-detail',
    templateUrl: './product-detail.html',
    styleUrls: ['./product-detail.css'],
    imports: [CommonModule,RouterLink]
  })
export class ProductDetail implements OnInit, OnDestroy {
  product: Product | null = null;
  loading = true;
  error: string | null = null;
  products: any[] = []; 
  relatedProducts: Product[] = [];

  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);
  private routeSub: Subscription | undefined;

  ngOnInit() {
    console.log('ProductDetail ngOnInit called');
    
    this.routeSub = this.route.params.subscribe(params => {
      const id = Number(params['id']);
      console.log('Route parameter received:', id);
      
      if (id) {
        console.log('Calling loadProduct with ID:', id);
        this.loadProduct(id);
      } else {
        console.error('Invalid product ID:', id);
        this.product = null;
        this.loading = false;
        this.error = 'Invalid product ID';
      }
    });
  }

  ngOnDestroy() {
    if (this.routeSub) {
      this.routeSub.unsubscribe();
    }
  }

  loadProduct(id: number) {
    console.log('loadProduct called with ID:', id);
    
    if (!id) {
      console.error('Invalid product ID in loadProduct');
      this.product = null;
      this.loading = false;
      this.error = 'Invalid product ID';
      return;
    }

    this.loading = true;
    this.product = null;
    this.error = null;

    console.log('Making HTTP request for product ID:', id);
    
    this.productService.getProductByID(id).subscribe({
      next: (p) => {
        console.log('SUCCESS: Product received:', p);
        this.product = p;
        this.loading = false;
        this.error = null;
      
        this.loadRelatedProducts(id);
        this.cdr.markForCheck();
        console.log('After setting product - Loading:', this.loading, 'Product:', this.product);
      },
      error: (error) => {
        console.error('ERROR: Error fetching product:', error);
        this.product = null;
        this.loading = false;
        this.error = `Error loading product: ${error.message || 'Unknown error'}`;
      },
      complete: () => {
        this.cdr.markForCheck();
        console.log('HTTP request completed');
      }
    });
  }

loadRelatedProducts(id: number) {
  debugger; 
  console.log('Loading related products for product ID:', id);  
this.productService.getAll().subscribe({
  next:(products)=>{
  const currentProduct = this.product;
   if (currentProduct) {
          this.relatedProducts = products.filter(p=>p.category===currentProduct.category && p.id!==currentProduct.id);
        }
        console.log('Related products loaded:', this.relatedProducts);
        this.cdr.detectChanges();
  },   
     error: (error) => {
        console.error('Error loading related products:', error);
        this.relatedProducts = [];
      }
   });

}


  // get fullStars() {
  //   const stars = Array(Math.floor(this.product?.rating.rate || 0)).fill(0);
  //   return stars;
  // }

  // get emptyStars() {
  //   const r = this.product?.rating.rate || 0;
  //   const stars = Array(5 - Math.ceil(r)).fill(0);
  //   return stars;
  // }

  // get hasHalf() {
  //   const r = this.product?.rating.rate || 0;
  //   return r % 1 !== 0 && r > 0;
  // }
}