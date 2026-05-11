export interface CreateAgentRequest {
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
  department: string;
}

export interface Agent {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  department: string;
  status: AgentStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AgentStatusUpdateRequest {
  status: AgentStatus;
}

export enum AgentStatus {
  Available = 'Available',
  Busy = 'Busy',
  Offline = 'Offline'
}

export interface AgentsListResponse {
  agents: Agent[];
  totalCount: number;
}
