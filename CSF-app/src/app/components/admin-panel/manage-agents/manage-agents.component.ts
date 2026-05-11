import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AgentService } from '../../../services/agent.service';
import { Agent, AgentStatus, CreateAgentRequest } from '../../../models/agent.model';

@Component({
  selector: 'app-manage-agents',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-agents.component.html',
  styleUrls: ['./manage-agents.component.scss']
})
export class ManageAgentsComponent implements OnInit {
  agents: Agent[] = [];
  loading = true;
  error = '';
  success = '';
  showAddForm = false;

  newAgent: CreateAgentRequest = {
    name: '',
    email: '',
    password: '',
    phoneNumber: '',
    department: ''
  };

  statusOptions = Object.values(AgentStatus);

  constructor(
    private agentService: AgentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadAgents();
  }

  loadAgents(): void {
    this.loading = true;
    this.agentService.getAgents().subscribe({
      next: (agents) => {
        this.agents = Array.isArray(agents) ? agents : (agents as any).agents || [];
        this.loading = false;
        this.cdr.detectChanges(); // Force view update
      },
      error: (error) => {
        this.error = 'Failed to load agents';
        this.loading = false;
        this.cdr.detectChanges(); // Force view update
      }
    });
  }

  createAgent(): void {
    this.error = '';
    this.success = '';

    if (!this.newAgent.name || !this.newAgent.email || !this.newAgent.password) {
      this.error = 'Please fill in all required fields';
      return;
    }

    this.agentService.createAgent(this.newAgent).subscribe({
      next: (agent) => {
        this.agents.push(agent);
        this.success = 'Agent created successfully';
        this.resetForm();
        this.showAddForm = false;
        this.cdr.detectChanges(); // Force view update
      },
      error: (error) => {
        this.error = error.error?.message || 'Failed to create agent';
        this.cdr.detectChanges(); // Force view update
      }
    });
  }

  updateAgentStatus(agent: Agent, newStatus: AgentStatus): void {
    this.agentService.updateAgentStatus(agent.id, { status: newStatus }).subscribe({
      next: (updated) => {
        const index = this.agents.findIndex(a => a.id === agent.id);
        if (index > -1) {
          this.agents[index] = updated;
        }
        this.success = 'Agent status updated';
        this.cdr.detectChanges(); // Force view update
      },
      error: (error) => {
        this.error = 'Failed to update agent status';
        this.cdr.detectChanges(); // Force view update
      }
    });
  }

  deleteAgent(id: string): void {
    if (confirm('Are you sure you want to delete this agent?')) {
      this.agentService.deleteAgent(id).subscribe({
        next: () => {
          this.agents = this.agents.filter(a => a.id !== id);
          this.success = 'Agent deleted';
          this.cdr.detectChanges(); // Force view update
        },
        error: (error) => {
          this.error = 'Failed to delete agent';
          this.cdr.detectChanges(); // Force view update
        }
      });
    }
  }

  resetForm(): void {
    this.newAgent = {
      name: '',
      email: '',
      password: '',
      phoneNumber: '',
      department: ''
    };
  }

  getStatusClass(status: AgentStatus): string {
    return status.toLowerCase();
  }
}
