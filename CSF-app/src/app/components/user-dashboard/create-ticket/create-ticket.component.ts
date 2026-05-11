import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TicketService } from '../../../services/ticket.service';

@Component({
  selector: 'app-create-ticket',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './create-ticket.component.html',
  styleUrls: ['./create-ticket.component.scss']
})
export class CreateTicketComponent {
  ticketForm: FormGroup;
  loading = false;
  submitted = false;
  error = '';
  success = false;

  constructor(
    private formBuilder: FormBuilder,
    private ticketService: TicketService,
    public router: Router
  ) {
    this.ticketForm = this.formBuilder.group({
      title: ['', [Validators.required, Validators.minLength(5)]],
      description: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  get f() {
    return this.ticketForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;
    this.error = '';

    if (this.ticketForm.invalid) {
      return;
    }

    this.loading = true;
    this.ticketService.createTicket(this.ticketForm.value).subscribe({
      next: (response) => {
        this.success = true;
        setTimeout(() => {
          this.router.navigate(['/dashboard/tickets']);
        }, 1500);
      },
      error: (error) => {
        this.loading = false;
        this.error = error.error?.message || 'Failed to create ticket';
      }
    });
  }
}
