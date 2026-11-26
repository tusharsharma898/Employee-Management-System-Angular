import { Injectable, Service } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, GuardResult, MaybeAsync, Route, Router, RouterStateSnapshot } from '@angular/router';
import { LoginService } from './login-service';

@Injectable({
  providedIn: 'root'
})
export class Jwtactiveguardservice implements CanActivate {
    constructor(private router: Router,private loginService:LoginService){}
    canActivate():boolean{
        if(this.loginService.isauthenticated()){
            return true;
        }
        else{
            alert("Please login first");
            this.router.navigate(['/login']);
            return false;
        }
    }
}
