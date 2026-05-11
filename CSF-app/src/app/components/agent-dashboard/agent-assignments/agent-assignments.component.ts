import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AssignmentService } from '../../../services/assignment.service';
import { TicketService } from '../../../services/ticket.service';
import { AuthService } from '../../../services/auth.service';
import { AgentService } from '../../../services/agent.service';
import { Assignment } from '../../../models/assignment.model';

@Component({
  selector: 'app-agent-assignments',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './agent-assignments.component.html',
  styleUrls: ['./agent-assignments.component.scss']
})
export class AgentAssignmentsComponent implements OnInit {
  assignments: Assignment[] = [];
  loading = true;
  error = '';
  success = '';
  agentId = '';

  responseForm: FormGroup;
  showResponseForm: Record<string | number, boolean> = {};

  constructor(
    private assignmentService: AssignmentService,
    private ticketService: TicketService,
    private authService: AuthService,
    private agentService: AgentService,
    private formBuilder: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {
    this.responseForm = this.formBuilder.group({
      content: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit(): void {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      this.error = 'Unable to identify current user.';
      this.loading = false;
      return;
    }

    // Resolve agentId from agents table by matching email
    this.agentService.getAgentByEmail(currentUser.email).subscribe({
      next: (agent) => {
        if (agent) {
          this.agentId = agent.id;
          this.loadAssignments(agent.id);
        } else {
          this.error = 'Agent profile not found for this account.';
          this.loading = false;
          this.cdr.detectChanges(); // Force view update
        }
      },
      error: () => {
        this.error = 'Failed to load agent profile.';
        this.loading = false;
        this.cdr.detectChanges(); // Force view update
      }
    });
  }

  loadAssignments(agentId: string): void {
    this.loading = true;
    this.assignmentService.getAgentAssignments(agentId).subscribe({
      next: (response) => {
        let items = response.assignments ?? (response as any) ?? [];
        if (!Array.isArray(items)) {
          items = [];
        }
        this.assignments = items;

        // Fetch ticket details for assignments missing title/description
        this.assignments.forEach(assignment => {
          if (!assignment.ticketTitle && !assignment.title && !(assignment as any).Title) {
            this.ticketService.getTicketById(assignment.ticketId.toString()).subscribe({
              next: (ticket) => {
                assignment.ticketTitle = ticket.title;
                assignment.ticketDescription = ticket.description;
                this.cdr.detectChanges();
              }
            });
          }
        });

        this.loading = false;
        this.cdr.detectChanges(); // Force view update
      },
      error: () => {
        this.error = 'Failed to load assignments';
        this.loading = false;
        this.cdr.detectChanges(); // Force view update
      }
    });
  }

  toggleResponseForm(assignmentId: string | number): void {
    const isOpen = this.showResponseForm[assignmentId];
    this.showResponseForm = {};
    if (!isOpen) {
      this.showResponseForm[assignmentId] = true;
      this.responseForm.reset();
    }
  }

  addResponse(assignment: Assignment): void {
    this.error = '';
    this.success = '';

    if (this.responseForm.invalid) return;

    this.ticketService.addResponse({
      ticketId: assignment.ticketId,
      agentId: this.agentId,
      content: this.responseForm.get('content')?.value
    }).subscribe({
      next: () => {
        this.success = 'Response added successfully!';
        this.showResponseForm[assignment.id] = false;
        this.responseForm.reset();
        this.cdr.detectChanges(); // Force view update
        setTimeout(() => { this.success = ''; this.cdr.detectChanges(); }, 4000);
      },
      error: () => {
        this.error = 'Failed to add response. Please try again.';
        this.cdr.detectChanges(); // Force view update
      }
    });
  }

  resolveTicket(assignment: Assignment): void {
    if (!confirm('Mark this ticket as resolved?')) return;

    this.assignmentService.resolveTicket({ ticketId: assignment.ticketId }).subscribe({
      next: () => {
        this.success = 'Ticket resolved successfully!';
        this.loadAssignments(this.agentId);
        this.cdr.detectChanges(); // Force view update
        setTimeout(() => { this.success = ''; this.cdr.detectChanges(); }, 4000);
      },
      error: () => {
        this.error = 'Failed to resolve ticket. Please try again.';
        this.cdr.detectChanges(); // Force view update
      }
    });
  }

  getTicketDisplay(assignment: Assignment): string {
    return assignment.ticketTitle || (assignment as any).Title || (assignment as any).title || assignment.ticketId;
  }

  getTicketDescription(assignment: Assignment): string {
    return assignment.ticketDescription || (assignment as any).Description || (assignment as any).description || 'No description available.';
  }
}
