import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, FormsModule,ReactiveFormsModule,Validators ,FormBuilder,AbstractControl } from '@angular/forms';
import { AuthService } from '../../Services/authService/auth-service';
import { inject } from '@angular/core';
//import{registerform}

@Component({
  selector: 'app-register',
   standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  RegisterForm: FormGroup;
  showPassword :boolean= false;
  confirmShowPassword :boolean= false;
  private authService =inject(AuthService);
DateOfBirth: Date = new Date();
  constructor(private rb: FormBuilder) 
  {
    this.RegisterForm = this.rb.group({
    // firstName:['', Validators.required],
    // middleName:[''],
    // lastName: ['', Validators.required],
    // Email:['', Validators.email],
    // Password: ['', [Validators.required, Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[A-Za-z\\d]{8,}$')]],
    // ConfirmPassword: ['', Validators.required],
    // PhoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
     firstName: ['', Validators.required],
      middleName: [''],
      lastName: ['', Validators.required],
      Email: ['', [Validators.required, Validators.email]],
Password: ['', [Validators.required, Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,}$')]],  ConfirmPassword: ['', Validators.required],
      PhoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
    }, { validators: this.passwordMatchValidator });
    
  }

passwordMatchValidator(control: AbstractControl) {
  const password = control.get('Password');
  const confirmPassword = control.get('ConfirmPassword');
  
  if (password && confirmPassword) {
    const passValue = password.value?.trim();
    const confirmValue = confirmPassword.value?.trim();
    
    if (passValue !== confirmValue) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
  }
  return null;
}

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
 //   this.confirmShowPassword = !this.confirmShowPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.confirmShowPassword = !this.confirmShowPassword;
  }


  onSubmit() {
    console.log(this.RegisterForm.value);
    if(this.RegisterForm.valid){
      // Perform registration logic here
     const formData = this.RegisterForm.value;
  
  // Prepare the payload with proper property names
  const payload = {
    Email: formData.Email,
    Password: formData.Password,
    FirstName: formData.firstName,  // Note the casing
    LastName: formData.lastName,    // Note the casing
    MiddleName: formData.middleName, // Note the casing
    PhoneNumber: formData.PhoneNumber,
    Role: 'User', // Or get this from your form
    DateOfBirth: formData.DateOfBirth, // Add to your form if needed
    Specialization: formData.Specialization, // Add to your form if needed
    LicenseNumber: formData.LicenseNumber // Add to your form if needed
  };


    console.log('API Payload being sent:', payload);
    console.log('Payload JSON:', JSON.stringify(payload));
    

   

     this.authService.register(payload).subscribe({
      next: (res) => {
        console.log('Registration response:', res);
      },
      error: (err) => {
        console.error('Registration error:', err);
      }
     });
    }
  }

}
      
