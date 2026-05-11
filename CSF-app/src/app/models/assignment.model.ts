export interface CreateAssignmentRequest {
  ticketId: string;
  agentId: string;
  priority: Priority;
  note: string;
}

export interface Assignment {
  id: string | number;
  ticketId: string | number;
  title?: string;
  description?: string;
  ticketTitle?: string;
  ticketDescription?: string;
  agentId: string;
  agentName: string;
  assignedBy?: string;
  assignedAt: string;
  resolvedAt?: string | null;
  isActive: boolean;
  notes?: string | null;
}

export interface OpenTicket {
  ticketId: string;
  userId: string;
  title: string;
  status: string;
  createdAt: string;
}

export interface ResolveTicketRequest {
  ticketId: string | number;
}

export interface AssignmentsResponse {
  assignments: Assignment[];
  totalCount: number;
}

export interface OpenTicketsResponse {
  tickets: OpenTicket[];
  totalCount: number;
}

export enum Priority {
  Low = 'Low',
  Medium = 'Medium',
  High = 'High',
  Critical = 'Critical'
}
