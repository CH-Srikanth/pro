import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../Services/authService/auth-service';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';


export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
    const authService = inject(AuthService);
    const router= inject(Router)

//Check if user is authenticated
    if (authService.isAuthenticated()) {
      return true; // Allow access
    }
    else {
      // Redirect to the login page and block access
      return router.createUrlTree(['/login'],{
         queryParams: { returnUrl: state.url }
      });//Added return URL: This allows you to redirect users back to the page they were trying to access after login
       
    }
 //return true;
};
