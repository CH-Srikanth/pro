import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection, } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { routes } from './app.routes';
import { withInterceptors } from '@angular/common/http';
import { authinterceptorInterceptor } from './Services/interceptor/authinterceptor-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    //  provideZoneChangeDetection({ eventCoalescing: true, runCoalescing: true }),
    provideHttpClient(withFetch()),
    provideZonelessChangeDetection(),
    provideHttpClient(withInterceptors([authinterceptorInterceptor])),//When you use provideHttpClient(), you're setting up Angular's HTTP client with specific configuration. The withInterceptors() function 
    // is how you tell Angular: "Hey, I want these interceptors to run for every HTTP request made in my app."
    
    //Your authinterceptorInterceptor code exists but never gets called
    // HTTP requests will go out without the Authorization header
    // The 401 error handling won't work
    // Your guard might work, but API calls will fail due to missing authentication

    provideRouter(routes),

  ]
};
