import { Injectable, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, interval, Subscription } from 'rxjs';
import { Notification, NotificationsResponse, NotificationType } from '../models/notification.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class NotificationService implements OnDestroy {
  private notificationApiUrl = '/api/notifications';

  private notificationsSubject = new BehaviorSubject<Notification[]>([]);
  public notifications$ = this.notificationsSubject.asObservable();

  private unreadCountSubject = new BehaviorSubject<number>(0);
  public unreadCount$ = this.unreadCountSubject.asObservable();

  private pollingSub?: Subscription;
  private authSub?: Subscription;

  constructor(private http: HttpClient, private authService: AuthService) {
    // Auto-start/stop polling based on authentication state
    this.authSub = this.authService.isAuthenticated$.subscribe(isAuth => {
      if (isAuth) {
        this.refreshNotifications(); // immediate load
        this.startPolling();
      } else {
        this.stopPolling();
        this.notificationsSubject.next([]);
        this.unreadCountSubject.next(0);
      }
    });
  }

  ngOnDestroy(): void {
    this.stopPolling();
    this.authSub?.unsubscribe();
  }

  getNotifications(): Observable<NotificationsResponse> {
    return this.http.get<NotificationsResponse>(this.notificationApiUrl);
  }

  markAsRead(notificationId: number): Observable<any> {
    return this.http.patch(`${this.notificationApiUrl}/${notificationId}/read`, {});
  }

  markAllAsRead(): Observable<any> {
    return this.http.patch(`${this.notificationApiUrl}/read-all`, {});
  }

  refreshNotifications(): void {
    if (!this.authService.isAuthenticated()) return;
    this.getNotifications().subscribe({
      next: (response: NotificationsResponse) => {
        this.notificationsSubject.next(response.notifications);
        this.unreadCountSubject.next(response.unreadCount);
      },
      error: (error) => {
        console.error('Error fetching notifications:', error);
      }
    });
  }

  private startPolling(): void {
    this.stopPolling(); // clear any existing
    this.pollingSub = interval(3000).subscribe(() => {
      this.refreshNotifications();
    });
  }

  private stopPolling(): void {
    this.pollingSub?.unsubscribe();
    this.pollingSub = undefined;
  }

  getNotificationIcon(type: NotificationType): string {
    const iconMap: Record<NotificationType, string> = {
      [NotificationType.TicketCreated]: '🎫',
      [NotificationType.TicketUpdated]: '✏️',
      [NotificationType.ResponseAdded]: '💬',
      [NotificationType.TicketAssigned]: '👤',
      [NotificationType.TicketResolved]: '✅',
      [NotificationType.TicketRejected]: '❌'
    };
    return iconMap[type] || '📢';
  }

  getNotificationLabel(type: NotificationType): string {
    const labelMap: Record<NotificationType, string> = {
      [NotificationType.TicketCreated]: 'Ticket Created',
      [NotificationType.TicketUpdated]: 'Ticket Updated',
      [NotificationType.ResponseAdded]: 'New Response',
      [NotificationType.TicketAssigned]: 'Ticket Assigned',
      [NotificationType.TicketResolved]: 'Ticket Resolved',
      [NotificationType.TicketRejected]: 'Ticket Rejected'
    };
    return labelMap[type] || 'Notification';
  }
}
