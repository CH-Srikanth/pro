export interface loginModel {
Email:string;
Password: string;
}

export interface LoginResponse {
  token: string;
  user?: any; // Add other properties you expect
  message?: string;
}


export interface LogoutResponse {
  message: string;
  success: boolean;
}