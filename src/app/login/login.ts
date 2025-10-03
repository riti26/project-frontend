import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  standalone: false,
})

export class LoginComponent implements OnInit {
  username = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}
  ngOnInit(): void {
    // initialization code
  }

  login() {
    this.authService.login(this.username, this.password).subscribe({
      next: (res) => {
        // Save token & role
        localStorage.setItem('token', res.token);
        localStorage.setItem('role', res.role);

        // Redirect based on role
        if (res.role === 'Admin') {
          this.router.navigate(['/dashboard']); // Admin dashboard
        } else if (res.role === 'Operator') {
          this.router.navigate(['/dashboard']); // Operator dashboard (can have separate route if needed)
        }
      },
      error: (err) => {
        this.errorMessage = 'Invalid username or password';
      }
    });
  }
}
