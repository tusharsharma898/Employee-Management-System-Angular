import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { LoginModel } from '../models/loginModel';
import { RegisterModel } from '../models/register-model';
import { ChangePasswordModel } from '../models/change-password-model';
import { ProfileModel } from '../models/profile-model';
import { JwtHelperService } from '@auth0/angular-jwt';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  currentUserName: string = '';
  currentUserRole: string = '';

  constructor(private httpClient: HttpClient,private jwthelperService:JwtHelperService) {

    const user = sessionStorage.getItem('currentUser');

    if (user) {
      const loggedInUser = JSON.parse(user);
      this.currentUserName = loggedInUser.userName;
      this.currentUserRole = this.readRole(loggedInUser);
    }
  }

  CheckUser(login: LoginModel): Observable<any> {

    return this.httpClient.post<any>(
      'https://localhost:7170/api/account/authenticate',
      login
    ).pipe(
      map(user => {
        if (user) {
          this.currentUserName = user.userName;
          this.currentUserRole = this.readRole(user);

          sessionStorage.setItem(
            'currentUser',
            JSON.stringify(user)
          );
        }

        return null;
      })
    );
  }

  //isauthenticated
  public isauthenticated(): boolean {
    if(this.jwthelperService.isTokenExpired()){
      return false;
    }
    return true;
  }

  public hasAnyRole(allowedRoles: string[]): boolean {
    const user = this.getStoredUser();
    const roles = this.readRoles(user).map(role => role.toLowerCase());
    return allowedRoles.some(allowed => roles.includes(allowed.toLowerCase()));
  }

  private getStoredUser(): any {
    try {
      return JSON.parse(sessionStorage.getItem('currentUser') || 'null');
    } catch {
      return null;
    }
  }

  private readRole(user: any): string {
    return this.readRoles(user)[0] ?? '';
  }

  private readRoles(user: any): string[] {
    const token = user?.token;
    let claims: any = {};
    try {
      claims = token ? this.jwthelperService.decodeToken(token) || {} : {};
    } catch {
      // Fall back to a role returned directly in the login response.
    }

    const role = user?.role ?? user?.roles ??
      claims.role ?? claims.roles ??
      claims['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];
    return (Array.isArray(role) ? role : [role])
      .filter(value => typeof value === 'string' && value.length > 0);
  }
  //
  RegisterUser(register: RegisterModel): Observable<any> {
    return this.httpClient.post(
      'https://localhost:7170/api/account/register',
      register,
      { responseType: 'text' }
    );
  }
  GetProfile(): Observable<any> {

  const user = JSON.parse(sessionStorage.getItem('currentUser') || '{}');

  return this.httpClient.get(
    `https://localhost:7170/api/account/profile/${user.id}`
  );
}

UpdateProfile(profile: ProfileModel): Observable<string> {
  return this.httpClient.put(
    'https://localhost:7170/api/account/profile',
    profile,
    { responseType: 'text' }
  );
}

ChangePassword(model: ChangePasswordModel): Observable<any> {

  const user = JSON.parse(sessionStorage.getItem('currentUser') || '{}');

  return this.httpClient.post(
    `https://localhost:7170/api/account/change-password/${user.id}`,
    model,
    { responseType: 'text' }
  );
}
Logout() {
  sessionStorage.removeItem('currentUser');
  localStorage.removeItem('token');

  // Clear username from LoginService
  this.currentUserName = '';
  this.currentUserRole = '';
}
}
