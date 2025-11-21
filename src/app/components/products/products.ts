import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ProductService } from '../../Services/product-service';
import { ChangeDetectorRef } from '@angular/core';
import { Product } from '../../models/product.model';
@Component({
  standalone: true,
  selector: 'app-products',
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
  imports: [CommonModule, RouterLink]
})
export class Products implements OnInit {
  products: any[] = [];
   totalItems = 70; // Example: total number of items
  currentPage = 1; // Initial page
  itemsPerPage = 6; // Items per page
totalPage:number=0;
  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getAll().subscribe({
      
      next: (res) => (this.products = res),
      
      error: (err) => console.error('Error loading products', err)
    });
    this.cdr.detectChanges();
  }

paginatedItems(): Product[] {
  const startIndex = (this.currentPage - 1) * this.itemsPerPage;
  const endIndex = startIndex + this.itemsPerPage;
  return this.products.slice(startIndex, endIndex);
}

setCurrentPage(page: number): void {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage = page;
    }
  }

  totalPages(): number {
    
    this.totalPage= Math.ceil(this.totalItems / this.itemsPerPage);
    console.log('Total Pages:', this.totalPage);
    return this.totalPage;
  }



}
