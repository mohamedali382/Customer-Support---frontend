import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-unauthorized',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="unauthorized-container">
      <div class="error-card">
        <div class="error-code">🚫</div>
        <h1>Access Denied</h1>
        <p>You don't have permission to access this page.</p>
        <p class="error-details">Only users with the appropriate role can access this resource.</p>
        <a routerLink="/" class="btn btn-primary">Go Back Home</a>
      </div>
    </div>
  `,
  styles: [`
    .unauthorized-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 1rem;
    }

    .error-card {
      background: white;
      padding: 3rem;
      border-radius: 1rem;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
      text-align: center;
      max-width: 500px;
    }

    .error-code {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    h1 {
      font-size: 2rem;
      margin: 1rem 0;
      color: #333;
    }

    p {
      color: #666;
      margin: 0.5rem 0;
    }

    .error-details {
      font-size: 0.9rem;
      margin-top: 1rem;
    }

    .btn {
      display: inline-block;
      padding: 0.75rem 2rem;
      margin-top: 2rem;
      border-radius: 0.5rem;
      text-decoration: none;
      font-weight: 500;
      transition: all 0.3s ease;
    }

    .btn-primary {
      background-color: #667eea;
      color: white;
    }

    .btn-primary:hover {
      background-color: #5568d3;
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
    }
  `]
})
export class UnauthorizedComponent {}
