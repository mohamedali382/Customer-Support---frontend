import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TicketService } from '../../../services/ticket.service';
import { AuthService } from '../../../services/auth.service';
import { AgentService } from '../../../services/agent.service';
import { AssignmentService } from '../../../services/assignment.service';
import { TicketDetail, TicketResponse } from '../../../models/ticket.model';
import { UserRole } from '../../../models/auth.model';

@Component({
  selector: 'app-ticket-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './ticket-detail.component.html',
  styleUrls: ['./ticket-detail.component.scss']
})
export class TicketDetailComponent implements OnInit {
  ticket: any | null = null; // Use any to accommodate Assignment mapping
  responses: TicketResponse[] = [];
  loading = true;
  error = '';
  ticketId: string = '';
  agentId: string = '';
  responseForm: FormGroup;
  success = '';

  constructor(
    private ticketService: TicketService,
    private authService: AuthService,
    private agentService: AgentService,
    private assignmentService: AssignmentService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private location: Location,
    private formBuilder: FormBuilder
  ) {
    this.responseForm = this.formBuilder.group({
      content: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  get currentUser() {
    return this.authService.getCurrentUser();
  }

  get isAgent(): boolean {
    return this.currentUser?.role === UserRole.Agent;
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.ticketId = params['id'];
      this.loadTicket();
      this.loadResponses();
    });
  }

  loadTicket(): void {
    if (this.isAgent) {
      this.loadTicketAsAgent();
    } else {
      this.loadTicketAsUser();
    }
  }

  loadTicketAsUser(): void {
    this.ticketService.getTicketById(this.ticketId).subscribe({
      next: (response) => {
        this.ticket = Array.isArray(response) ? response[0] : (response as any).ticket || response;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.error = 'Failed to load ticket';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadTicketAsAgent(): void {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) return;

    this.agentService.getAgentByEmail(currentUser.email).subscribe({
      next: (agent) => {
        if (agent) {
          this.agentId = agent.id;
          this.assignmentService.getAgentAssignments(agent.id).subscribe({
            next: (response) => {
              const assignments = response.assignments ?? (response as any) ?? [];
              const match = assignments.find((a: any) => a.ticketId.toString() === this.ticketId.toString());
              if (match) {
                // Map assignment to ticket-like object
                this.ticket = {
                  ...match,
                  id: match.ticketId,
                  created: match.assignedAt,
                  title: match.title || (match as any).Title || match.ticketTitle,
                  description: match.description || (match as any).Description || match.ticketDescription,
                  status: match.isActive ? 'InProgress' : 'Resolved'
                };
              } else {
                this.error = 'Assignment not found for this ticket';
              }
              this.loading = false;
              this.cdr.detectChanges();
            },
            error: () => {
              this.error = 'Failed to load assignments';
              this.loading = false;
              this.cdr.detectChanges();
            }
          });
        }
      }
    });
  }

  loadResponses(): void {
    this.ticketService.getTicketResponses(this.ticketId).subscribe({
      next: (responses) => {
        this.responses = Array.isArray(responses) ? responses : (responses as any).responses || [];
        this.cdr.detectChanges(); // Force view update
      },
      error: (error) => {
        console.error('Failed to load responses:', error);
        this.cdr.detectChanges(); // Force view update
      }
    });
  }

  addResponse(): void {
    if (this.responseForm.invalid || !this.ticket) return;

    this.ticketService.addResponse({
      ticketId: this.ticketId,
      agentId: this.agentId || this.currentUser?.id || '',
      content: this.responseForm.get('content')?.value
    }).subscribe({
      next: () => {
        this.success = 'Response added successfully!';
        this.responseForm.reset();
        this.loadResponses();
        this.cdr.detectChanges();
        setTimeout(() => { this.success = ''; this.cdr.detectChanges(); }, 4000);
      },
      error: () => {
        this.error = 'Failed to add response. Please try again.';
        this.cdr.detectChanges();
      }
    });
  }

  resolveTicket(): void {
    if (!this.ticket || !this.isAgent) return;
    if (!confirm('Mark this ticket as resolved?')) return;

    this.assignmentService.resolveTicket({ ticketId: this.ticketId }).subscribe({
      next: () => {
        this.success = 'Ticket resolved successfully!';
        this.ticket.status = 'Resolved';
        this.cdr.detectChanges();
        setTimeout(() => { this.success = ''; this.cdr.detectChanges(); }, 4000);
      },
      error: () => {
        this.error = 'Failed to resolve ticket. Please try again.';
        this.cdr.detectChanges();
      }
    });
  }

  goBack(): void {
    this.location.back();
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
}
