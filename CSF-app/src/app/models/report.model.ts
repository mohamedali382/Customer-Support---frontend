export interface AgentPerformance {
  agentId: string;
  agentName: string;
  resolvedCount: number;
  averageResolutionHours: number;
}

export interface DailyTicket {
  date: string;
  count: number;
}

export interface Report {
  totalTickets: number;
  openTickets: number;
  assignedTickets: number;
  resolvedTickets: number;
  averageResolutionHours: number;
  agentPerformance: AgentPerformance[];
  dailyTickets: DailyTicket[];
}
