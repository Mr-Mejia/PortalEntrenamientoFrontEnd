import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';
  regUsername = '';
  regEmail = '';
  regPassword = '';
  regConfirmPassword = '';
  errorMessage = '';
  loading = false;
  registerMode = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogin() {
    if (!this.username || !this.password) {
      this.errorMessage = 'Por favor completa todos los campos';
      return;
    }

    this.loading = true;
    this.authService.login(this.username, this.password).subscribe(
      (response: any) => {
        this.loading = false;
        if (response.success) {
          this.router.navigate(['/dashboard']);
        } else {
          this.errorMessage = response.message || 'Error en el login';
        }
      },
      (error: any) => {
        this.loading = false;
        console.error('Login error:', error);
        this.errorMessage = error.error?.message || 'Error conectando al servidor';
      }
    );
  }

  onRegister() {
    if (!this.regUsername || !this.regEmail || !this.regPassword || !this.regConfirmPassword) {
      this.errorMessage = 'Por favor completa todos los campos';
      return;
    }

    this.loading = true;
    this.authService.register(this.regUsername, this.regEmail, this.regPassword, this.regConfirmPassword)
      .subscribe(
        (response: any) => {
          this.loading = false;
          if (response.success) {
            this.errorMessage = 'Cuenta creada. Intenta iniciar sesión';
            this.registerMode = false;
            this.regUsername = '';
            this.regEmail = '';
            this.regPassword = '';
            this.regConfirmPassword = '';
          } else {
            this.errorMessage = response.message || 'Error en el registro';
          }
        },
        (error: any) => {
          this.loading = false;
          console.error('Register error:', error);
          this.errorMessage = error.error?.message || 'Error conectando al servidor';
        }
      );
  }
}
