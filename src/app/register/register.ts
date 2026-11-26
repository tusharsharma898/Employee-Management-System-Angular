import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LoginService } from '../services/login-service';
import { RegisterModel } from '../models/register-model';
import { ToastrService } from '@openng/ngx-toastr';

@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule,RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {

  registerModel: RegisterModel = new RegisterModel();

  constructor(
    private loginService: LoginService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  registerClick() {

    // 1. Check empty fields
    if (
      !this.registerModel.userName?.trim() ||
      !this.registerModel.email?.trim() ||
      !this.registerModel.phoneNumber?.trim() ||
      !this.registerModel.password ||
      !this.registerModel.confirmPassword
    ) {
      this.toastr.warning(
        'Please fill in all required fields.',
        'Validation'
      );
      return;
    }

    // 2. Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(this.registerModel.email)) {
      this.toastr.error(
        'Please enter a valid email address.',
        'Validation'
      );
      return;
    }

    // 3. Check password length
    if (this.registerModel.password.length < 6) {
      this.toastr.warning(
        'Password must contain at least 6 characters.',
        'Validation'
      );
      return;
    }

    // 4. Check password confirmation
    if (this.registerModel.password !== this.registerModel.confirmPassword) {
      this.toastr.error(
        'Passwords do not match.',
        'Validation'
      );
      return;
    }

    // 5. Call registration API
    this.loginService.RegisterUser(this.registerModel).subscribe({

      next: (response) => {

        this.toastr.success(
          'Your account has been created successfully!',
          'Registration Successful'
        );

        console.log(response);

        this.router.navigate(['/login']);
      },

      error: (error) => {

        console.error('Registration failed:', error);

        const errorData = error.error;

        // Backend validation errors
        if (errorData?.errors) {

          Object.values(errorData.errors).forEach((messages: any) => {

            messages.forEach((message: string) => {
              this.toastr.error(message, 'Validation Error');
            });

          });

        }

        // Backend returns an array of errors
        else if (Array.isArray(errorData)) {

          errorData.forEach((message: string) => {
            this.toastr.error(message, 'Registration Error');
          });

        }

        // Backend returns a string
        else if (typeof errorData === 'string') {

          this.toastr.error(errorData, 'Registration Error');

        }

        // Other errors
        else {

          this.toastr.error(
            errorData?.title || 'Registration failed. Please try again.',
            'Error'
          );
        }
      }
    });
  }
}