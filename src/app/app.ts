import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { LoginService } from './services/login-service';

@Component({
  imports: [RouterOutlet,RouterLink,CommonModule,FormsModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Angular_Project_123');
    currentUserName: string = '';
  constructor(private loginService:LoginService,private router:Router,private cdr:ChangeDetectorRef){
        this.currentUserName = this.loginService.currentUserName;

  }
  logoutClick() {
  this.loginService.Logout();

  this.currentUserName = '';

  this.cdr.detectChanges();

  this.router.navigate(['/login']);
}
}
