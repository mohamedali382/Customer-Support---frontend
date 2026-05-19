import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';
import { Observable } from 'rxjs';
import { Notification, NotificationType } from '../../models/notification.model';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet],
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss']
})
export class UserDashboardComponent implements OnInit {
  notifications$: Observable<Notification[]>;
  unreadCount$: Observable<number>;
  showNotifications = false;
  notificationsList: Notification[] = [];

  constructor(
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.notifications$ = this.notificationService.notifications$;
    this.unreadCount$ = this.notificationService.unreadCount$;
  }

  get currentUser() {
    return this.authService.getCurrentUser();
  }

  ngOnInit(): void {
    // Subscribe to the live notifications stream from the service
    this.notifications$.subscribe(list => {
      this.notificationsList = list;
      this.cdr.detectChanges(); // Force view update for real-time notifications
    });
  }

  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
  }

  closeNotifications(): void {
    this.showNotifications = false;
  }

  markAsRead(notification: Notification): void {
    this.notificationService.markAsRead(Number(notification.id)).subscribe({
      next: () => {
        this.notificationService.refreshNotifications();
        this.closeNotifications();
        if (notification.ticketId) {
          this.router.navigate(['/dashboard/ticket', notification.ticketId]);
        }
      }
    });
  }

  markAllAsRead(): void {
    this.notificationService.markAllAsRead().subscribe({
      next: () => this.notificationService.refreshNotifications()
    });
  }

  getNotificationIcon(type: NotificationType): string {
    return this.notificationService.getNotificationIcon(type);
  }

  getNotificationLabel(type: NotificationType): string {
    return this.notificationService.getNotificationLabel(type);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
