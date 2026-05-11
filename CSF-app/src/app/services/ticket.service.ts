import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  CreateTicketRequest,
  Ticket,
  TicketDetail,
  TicketResponse,
  CreateResponseRequest,
  TicketsListResponse
} from '../models/ticket.model';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  private ticketApiUrl = '/api/ticket';
  private responseApiUrl = '/api/ticket-responses';

  constructor(private http: HttpClient) {}

  createTicket(data: CreateTicketRequest): Observable<Ticket> {
    return this.http.post<Ticket>(`${this.ticketApiUrl}/CreateTicket`, data);
  }

  getMyTickets(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(`${this.ticketApiUrl}/mytickets`);
  }

  getTicketById(id: string): Observable<TicketDetail> {
    return this.http.get<TicketDetail>(`${this.ticketApiUrl}/${id}`);
  }

  getTicketResponses(ticketId: string): Observable<TicketResponse[]> {
    return this.http.get<TicketResponse[]>(`${this.responseApiUrl}/ticket/${ticketId}`);
  }

  addResponse(data: CreateResponseRequest): Observable<TicketResponse> {
    return this.http.post<TicketResponse>(`${this.responseApiUrl}`, data);
  }

  getUnreadNotificationCount(): Observable<{ unreadCount: number }> {
    return this.http.get<{ unreadCount: number }>(`${this.ticketApiUrl}/unread-count`);
  }
}
