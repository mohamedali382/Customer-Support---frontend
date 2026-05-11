export interface CreateTicketRequest {
  title: string;
  description: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  created: string;
  updated: string;
  userId?: string;
  userName?: string;
}

export interface TicketDetail extends Ticket {
  responses: TicketResponse[];
}

export interface TicketResponse {
  id: string;
  ticketId: string;
  ticketTitle: string;
  agentId: string;
  agentName: string;
  content: string;
  createdAt: string;
}

export interface CreateResponseRequest {
  ticketId: string | number;
  agentId: string;
  content: string;
}

export enum TicketStatus {
  Open = 'Open',
  InProgress = 'InProgress',
  Resolved = 'Resolved',
  Closed = 'Closed'
}

export interface TicketsListResponse {
  tickets: Ticket[];
  totalCount: number;
}
