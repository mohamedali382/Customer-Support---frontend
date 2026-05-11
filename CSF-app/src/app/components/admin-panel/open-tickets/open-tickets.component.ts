import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AssignmentService } from '../../../services/assignment.service';
import { AgentService } from '../../../services/agent.service';
import { OpenTicket } from '../../../models/assignment.model';
import { Agent } from '../../../models/agent.model';
import { Priority } from '../../../models/assignment.model';

@Component({
  selector: 'app-open-tickets',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './open-tickets.component.html',
  styleUrls: ['./open-tickets.component.scss']
})
export class OpenTicketsComponent implements OnInit {
  openTickets: OpenTicket[] = [];
  agents: Agent[] = [];
  loading = true;
  error = '';
  success = '';

  selectedTicketId: string = '';
  selectedAgentId: string = '';
  selectedPriority: Priority = Priority.Medium;
  assignmentNote: string = 'none';

  priorityOptions = Object.values(Priority);

  constructor(
    private assignmentService: AssignmentService,
    private agentService: AgentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadOpenTickets();
    this.loadAgents();
  }

  loadOpenTickets(): void {
    this.assignmentService.getOpenTickets().subscribe({
      next: (tickets) => {
        this.openTickets = Array.isArray(tickets) ? tickets : (tickets as any).tickets || [];
        this.loading = false;
        this.cdr.detectChanges(); // Force view update
      },
      error: (error) => {
        this.error = 'Failed to load open tickets';
        this.loading = false;
        this.cdr.detectChanges(); // Force view update
      }
    });
  }

  loadAgents(): void {
    this.agentService.getAgents().subscribe({
      next: (agents) => {
        this.agents = Array.isArray(agents) ? agents : (agents as any).agents || [];
        this.cdr.detectChanges(); // Force view update
      },
      error: (error) => {
        this.error = 'Failed to load agents';
        this.cdr.detectChanges(); // Force view update
      }
    });
  }

  assignTicket(): void {
    this.error = '';
    this.success = '';

    if (!this.selectedTicketId || !this.selectedAgentId) {
      this.error = 'Please select both ticket and agent';
      return;
    }

    this.assignmentService.createAssignment({
      ticketId: this.selectedTicketId,
      agentId: this.selectedAgentId,
      priority: this.selectedPriority,
      note: this.assignmentNote
    }).subscribe({
      next: () => {
        this.success = 'Ticket assigned successfully';
        this.openTickets = this.openTickets.filter(
          t => t.ticketId.toString() !== this.selectedTicketId.toString()
        );
        this.resetForm();
        this.cdr.detectChanges(); // Force view update
      },
      error: (error) => {
        this.error = error.error?.message || 'Failed to assign ticket';
        this.cdr.detectChanges(); // Force view update
      }
    });
  }

  resetForm(): void {
    this.selectedTicketId = '';
    this.selectedAgentId = '';
    this.selectedPriority = Priority.Medium;
    this.assignmentNote = 'none';
  }

  getStatusClass(status: string): string {
    return status.toLowerCase().replace(/\s/g, '-');
  }
}
