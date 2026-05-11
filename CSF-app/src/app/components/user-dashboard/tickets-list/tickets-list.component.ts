import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TicketService } from '../../../services/ticket.service';
import { Ticket } from '../../../models/ticket.model';

@Component({
  selector: 'app-tickets-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './tickets-list.component.html',
  styleUrls: ['./tickets-list.component.scss']
})
export class TicketsListComponent implements OnInit {
  tickets: Ticket[] = [];
  loading = true;
  error = '';

  constructor(
    private ticketService: TicketService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadTickets();
  }

  loadTickets(): void {
    this.loading = true;
    this.ticketService.getMyTickets().subscribe({
      next: (tickets: Ticket[]) => {
        // Fallback check in case the backend wrapper changes in the future
        this.tickets = Array.isArray(tickets) ? tickets : (tickets as any).tickets || [];
        this.loading = false;
        this.cdr.detectChanges(); // Force view update
      },
      error: (error) => {
        this.error = 'Failed to load tickets';
        this.loading = false;
        this.cdr.detectChanges(); // Force view update
      }
    });
  }

  getStatusClass(status: string): string {
    return status.toLowerCase().replace(/\s/g, '-');
  }

  getStatusBadgeClass(status: string): string {
    const map: Record<string, string> = {
      'Open': 'badge-open',
      'InProgress': 'badge-inprogress',
      'Resolved': 'badge-resolved',
      'Closed': 'badge-closed'
    };
    return map[status] || 'badge-closed';
  }

  getStatusIcon(status: string): string {
    const icons: { [key: string]: string } = {
      'Open': '🔴',
      'InProgress': '🟡',
      'Resolved': '🟢',
      'Closed': '⚫'
    };
    return icons[status] || '⚪';
  }
}
