
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ChangePasswordModel } from '../models/change-password-model';
import { LoginService } from '../services/login-service';
import { ToastrService } from '@openng/ngx-toastr';

@Component({
  selector: 'app-change-password',
  imports: [CommonModule, FormsModule],
  templateUrl: './change-password.html',
  styleUrl: './change-password.scss'
})
export class ChangePassword {

  passwordModel: ChangePasswordModel = new ChangePasswordModel();

  constructor(
    private loginService: LoginService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  changePasswordClick() {

    if (!this.passwordModel.currentPassword ||
        !this.passwordModel.newPassword ||
        !this.passwordModel.confirmNewPassword) {
      this.toastr.warning('Please fill in all password fields.', 'Validation');
      return;
    }

    if (this.passwordModel.newPassword.length < 6) {
      this.toastr.warning('New password must contain at least 6 characters.', 'Validation');
      return;
    }

    if (this.passwordModel.newPassword !== this.passwordModel.confirmNewPassword) {
      this.toastr.error('New password and confirm password do not match.', 'Validation');
      return;
    }

    this.loginService.ChangePassword(this.passwordModel).subscribe({

      next: (response) => {
  this.toastr.success(
    'Password changed successfully! Please log in again.',
    'Success'
  );

  // Logout the current user
  this.loginService.Logout();

  // Redirect to login page
  this.router.navigate(['/login']);
},

      error: (error) => {
        console.log(error);

        const errorData = error.error;

        if (errorData?.errors) {
          Object.values(errorData.errors).forEach((messages: any) => {
            messages.forEach((message: string) => {
              this.toastr.error(message, 'Validation Error');
            });
          });
        }
        else if (Array.isArray(errorData)) {
          errorData.forEach((message: string) => {
            this.toastr.error(message, 'Error');
          });
        }
        else if (typeof errorData === 'string') {
          this.toastr.error(errorData, 'Error');
        }
        else {
          this.toastr.error(
            errorData?.title || 'Unable to change password. Please check your current password.',
            'Error'
          );
        }
      }
    });
  }
}
