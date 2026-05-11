import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  CreateAgentRequest,
  Agent,
  AgentStatusUpdateRequest,
  AgentsListResponse
} from '../models/agent.model';

@Injectable({
  providedIn: 'root'
})
export class AgentService {
  private apiUrl = '/api/agents';

  constructor(private http: HttpClient) {}

  createAgent(data: CreateAgentRequest): Observable<Agent> {
    return this.http.post<Agent>(this.apiUrl, data);
  }

  getAgents(): Observable<Agent[]> {
    return this.http.get<AgentsListResponse>(this.apiUrl).pipe(
      map(response => response.agents || (response as any))
    );
  }

  getAgentById(id: string): Observable<Agent> {
    return this.http.get<Agent>(`${this.apiUrl}/${id}`);
  }

  updateAgentStatus(id: string, data: AgentStatusUpdateRequest): Observable<Agent> {
    return this.http.patch<Agent>(`${this.apiUrl}/${id}/status`, data);
  }

  deleteAgent(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  /**
   * Find the agent record for a given user email.
   * Used by the Agent role to resolve their agentId from the agents table.
   */
  getAgentByEmail(email: string): Observable<Agent | undefined> {
    return new Observable(observer => {
      this.getAgents().subscribe({
        next: (agents) => {
          const match = agents.find(a => a.email.toLowerCase() === email.toLowerCase());
          observer.next(match);
          observer.complete();
        },
        error: (err) => observer.error(err)
      });
    });
  }
}
