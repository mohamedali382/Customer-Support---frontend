import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  CreateAssignmentRequest,
  Assignment,
  OpenTicket,
  ResolveTicketRequest,
  AssignmentsResponse,
  OpenTicketsResponse
} from '../models/assignment.model';

@Injectable({
  providedIn: 'root'
})
export class AssignmentService {
  private assignmentApiUrl = '/api/assignments';

  constructor(private http: HttpClient) {}

  createAssignment(data: CreateAssignmentRequest): Observable<Assignment> {
    return this.http.post<Assignment>(this.assignmentApiUrl, data);
  }

  getOpenTickets(): Observable<OpenTicket[]> {
    return this.http.get<OpenTicket[]>(`${this.assignmentApiUrl}/open`);
  }

  getOpenTicketById(id: string): Observable<OpenTicket> {
    return this.http.get<OpenTicket>(`${this.assignmentApiUrl}/open/${id}`);
  }

  getAgentAssignments(agentId: string): Observable<AssignmentsResponse> {
    return this.http.get<AssignmentsResponse>(`${this.assignmentApiUrl}/agent/${agentId}`);
  }

  resolveTicket(data: ResolveTicketRequest): Observable<any> {
    return this.http.post(`${this.assignmentApiUrl}/resolve`, data);
  }
}
