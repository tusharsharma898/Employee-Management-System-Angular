import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideToastr } from '@openng/ngx-toastr';
import { provideAnimations } from '@angular/platform-browser/animations';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { Jwtintercepterservice } from './services/jwtintercepterservice';
import { JwtModule } from '@auth0/angular-jwt';

export function tokenGetter() {
  return sessionStorage.getItem('currentUser') ? JSON.parse(sessionStorage.getItem('currentUser') || '{}').token : null
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(
      withInterceptorsFromDi()
    ),
    importProvidersFrom(
      JwtModule.forRoot({
        config: {
          tokenGetter
        }
      })
    ),
    {
      provide:HTTP_INTERCEPTORS,
      useClass:Jwtintercepterservice,
      multi:true
    },
  provideAnimations(),
  provideToastr()
]
};
