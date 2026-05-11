export interface Notification {
  id: string;
  recipientId: string;
  recipientType: string;
  ticketId: string;
  ticketTitle: string;
  type: NotificationType;
  description: string;
  isRead: boolean;
  createdAt: string;
  readAt?: string;
}

export interface NotificationsResponse {
  notifications: Notification[];
  totalCount: number;
  unreadCount: number;
}

export interface UnreadCountResponse {
  unreadCount: number;
}

export enum NotificationType {
  TicketCreated = 'TicketCreated',
  TicketUpdated = 'TicketUpdated',
  ResponseAdded = 'ResponseAdded',
  TicketAssigned = 'TicketAssigned',
  TicketResolved = 'TicketResolved',
  TicketRejected = 'TicketRejected'
}
