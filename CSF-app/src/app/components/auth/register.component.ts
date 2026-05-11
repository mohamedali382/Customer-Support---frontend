import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  registerForm: FormGroup;
  loading = false;
  submitted = false;
  error = '';
  success = false;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.formBuilder.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', Validators.required],
      password: ['', [Validators.required]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordsMatch });
  }

  get f() {
    return this.registerForm.controls;
  }

  passwordsMatch(group: FormGroup): { [key: string]: any } | null {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  onSubmit(): void {
    this.submitted = true;
    this.error = '';

    if (this.registerForm.invalid) {
      return;
    }

    this.loading = true;
    const { fullName, email, phoneNumber, password } = this.registerForm.value;

    this.authService.register({
      fullName,
      email,
      phoneNumber,
      password
    }).subscribe({
      next: (response) => {
        this.success = true;
        setTimeout(() => {
          const role = this.authService.getCurrentUserRole();
          if (role === 'Admin') {
            this.router.navigate(['/admin']);
          } else if (role === 'Agent') {
            this.router.navigate(['/agent']);
          } else {
            this.router.navigate(['/dashboard']);
          }
        }, 1000);
      },
      error: (error) => {
        this.loading = false;
        console.error('Registration error details:', {
          status: error.status,
          statusText: error.statusText,
          error: error.error,
          message: error.error?.message || error.error?.Message || error.statusText
        });
        this.error = error.error?.message || error.error?.Message || error.statusText || 'Registration failed. Please try again.';
      }
    });
  }
}
