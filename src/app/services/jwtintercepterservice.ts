import { HttpInterceptor } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Jwtintercepterservice implements HttpInterceptor
{
    intercept(req: import("@angular/common/http").HttpRequest<any>,
     next: import("@angular/common/http").HttpHandler):
     import("rxjs").Observable<import("@angular/common/http").HttpEvent<any>>
    {
        var curentUser = { token: "" };
        var currentUserSession = sessionStorage.getItem('currentUser');
        if(currentUserSession!=null){
            curentUser = JSON.parse(currentUserSession);
        }
        req = req.clone({
            setHeaders: {
                Authorization: "Bearer " +curentUser.token
            }
        });
        return next.handle(req);
    }
}
