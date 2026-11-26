import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, UrlTree } from '@angular/router';
import { LoginService } from './login-service';

@Injectable({ providedIn: 'root' })
export class Jwtroleguardservice implements CanActivate {
  constructor(private router: Router, private loginService: LoginService) {}

  canActivate(route: ActivatedRouteSnapshot): boolean | UrlTree {
    if (route.data['allowAnonymous'] === true && !this.loginService.isauthenticated()) {
      return true;
    }

    const allowedRoles = route.data['roles'] as string[] | undefined;

    if (!allowedRoles?.length || this.loginService.hasAnyRole(allowedRoles)) {
      return true;
    }

    return this.router.createUrlTree(['/home']);
  }
}
