
import { Component } from '@angular/core';
import { ReactiveFormsModule, Validators, FormGroup, FormControl} from '@angular/forms';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';

import { AuthService } from '../../../core/services/auth';
import { Role } from '../../../core/models/role.enum';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  private authService = inject(AuthService);
  private router = inject(Router);

  errorMessage = '';

  loading = false;
  submitted = false;
  showPassword = false;

  loginForm = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.email
      ]
    }),

    password: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required
      ]
    })
  });

  get email() {
    return this.loginForm.controls.email;
  }

  get password() {
    return this.loginForm.controls.password;
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.loginForm.invalid || this.loading) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    const credentials = this.loginForm.getRawValue();

    this.authService.login(credentials)

      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: (response) => {
          this.authService.setSession(response);

          if (response.user.role === Role.CLIENT) {
            this.router.navigate(['/client/dashboard']);
          }
          else if (response.user.role === Role.CONSEILLER) {
            this.router.navigate(['/conseiller/dashboard']);
          }
        },
        error: (error) => {
          this.errorMessage = 'Email ou mot de passe incorrects';
        }
      });

  }
}
