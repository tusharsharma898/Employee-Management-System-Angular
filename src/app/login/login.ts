
import { Component } from '@angular/core';
import { LoginService } from '../services/login-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LoginModel } from '../models/loginModel';
import { ToastrService } from '@openng/ngx-toastr';

@Component({
  imports: [CommonModule, FormsModule,RouterLink],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  loginModel: LoginModel = new LoginModel();

  constructor(
    private loginService: LoginService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  loginClick() {

    console.log('Login button clicked');

    // Check username
    if (!this.loginModel.username?.trim()) {
      this.toastr.warning('Please enter username.', 'Validation');
      return;
    }

    // Check password
    if (!this.loginModel.password?.trim()) {
      this.toastr.warning('Please enter password.', 'Validation');
      return;
    }

    // Call Login API
    this.loginService.CheckUser(this.loginModel).subscribe(

       (response) => {
        console.log('Login successful:', response);

        this.toastr.success('Login successful!', 'Welcome');

        this.router.navigate([
          this.loginService.hasAnyRole(['Admin']) ? '/home' : '/employee'
        ]);
      },

       (error) => {
        console.log('Login API error:', error);

        const errorData = error.error;

        if (Array.isArray(errorData)) {
          errorData.forEach((message: string) => {
            this.toastr.error(message, 'Login Failed');
          });
        }
        else if (typeof errorData === 'string') {
          this.toastr.error(errorData, 'Login Failed');
        }
        else {
          this.toastr.error(
            'Invalid username or password.',
            'Login Failed'
          );
        }
      }
    );
  }
}
