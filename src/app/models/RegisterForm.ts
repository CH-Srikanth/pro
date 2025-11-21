// export interface RegisterForm {
//     firstName: string;
//     middleName?: string;
//     lastName: string;
//     Email:string;
//     Password: string;
//     ConfirmPassword: string;
//     PhoneNumber: string;
// }

// Update your RegisterForm interface to match backend
export interface RegisterForm {
  FirstName: string;
  LastName: string;
  Email: string;
  Password: string;
  PhoneNumber: string;
  middleName?: string;
  Role: string;
  LicenseNumber: string;
  Specialization: string;
  // Include other fields that might be optional in your form
  // DateOfBirth: Date; // Changed to string to match typical API date format
  ConfirmPassword?: string; // Make optional since we remove it before sending
}  

export interface RegisterResponse {
  message: string;
  user?: any;
  userId?: number;
  success?: boolean;
  // You might also get a token on register (if auto-login)
  token?: string;
}