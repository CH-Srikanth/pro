import { Component, inject } from '@angular/core';
import { FormControl,FormGroup,ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../../Services/product-service';

@Component({
  selector: 'app-addproduct',
  imports: [ReactiveFormsModule],
  templateUrl: './addproduct.html',
  styleUrl: './addproduct.css',
})

export class Addproduct {
 product: any;
 selectedFile: File | null = null;
// title:string='';
// price:Number=0;
// description:any;
// category:string='';

private service =inject(ProductService);



  products=new FormGroup({
    title:new FormControl(''),
    price:new FormControl(''),
    description:new FormControl(''),
    category:new FormControl(''),
    image:new FormControl(''),
  })

   onFileSelected(event: any) {
    
    const files: FileList = event.target.files;

    if (files && files.length > 0) {
      this.selectedFile = files[0]; // Store the first selected file
      console.log('Selected file:', this.selectedFile.name);
      // You can also iterate through 'files' if multiple selection is enabled
    }
  }

 
   submit(){
    debugger;
    const payload = {
      id: 0,
      title: this.products.get('title')?.value ?? '',
      price: Number(this.products.get('price')?.value || 0),
      description: this.products.get('description')?.value ?? '',
      category: this.products.get('category')?.value ?? '',
      image: this.selectedFile ? this.selectedFile.name : '',
         rating: {
      rate: 0, // Set a default rate
      count: 0 // Set a default count
    }

    };
   this.service.AddProduct(payload).subscribe({
   
    next:(res)=>{console.log('Product added successfully',res);},
    error:(err)=>{console.error('Error adding product',err);}
   });
   
  }

}
