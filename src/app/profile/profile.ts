
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoginService } from '../services/login-service';
import { ProfileModel } from '../models/profile-model';
import { ToastrService } from '@openng/ngx-toastr';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile implements OnInit {

  profileModel: ProfileModel = new ProfileModel();

  isEditing: boolean = false;

  constructor(
    private loginService: LoginService,
    private cdr: ChangeDetectorRef,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile() {
    this.loginService.GetProfile().subscribe({
      next: (response) => {
        console.log('Profile API Response:', response);

        this.profileModel = {
          userName: response.userName,
          email: response.email,
          phoneNumber: response.phoneNumber
        };

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.log(error);
        this.toastr.error('Unable to load profile.', 'Error');
      }
    });
  }

  editProfile() {
    this.isEditing = true;
  }

  cancelEdit() {
    this.isEditing = false;
    this.loadProfile();
  }

  saveProfile() {

    if (!this.profileModel.userName.trim() ||
        !this.profileModel.email.trim() ||
        !this.profileModel.phoneNumber.trim()) {
      this.toastr.warning('Please fill in all fields.', 'Validation');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(this.profileModel.email)) {
      this.toastr.error('Please enter a valid email address.', 'Validation');
      return;
    }

    this.loginService.UpdateProfile(this.profileModel).subscribe({
      next: () => {
        this.loginService.currentUserName = this.profileModel.userName;

        const storedUser = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
        storedUser.userName = this.profileModel.userName;
        sessionStorage.setItem('currentUser', JSON.stringify(storedUser));

        this.isEditing = false;
        this.toastr.success('Your profile was updated.', 'Success');
      },
      error: (error) => {
        console.error('Profile update failed:', error);
        this.toastr.error(
          error.error || 'Unable to update your profile. Please try again.',
          'Update failed'
        );
      }
    });

  }
}
