# API Integration Guide

## Overview

The Customer Support Ticketing System frontend communicates with multiple backend microservices. This guide explains each service and its endpoints.

## Services Architecture

```
┌─────────────────────────────────────────────────────────┐
│          Angular Frontend (4200)                         │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │          Auth Interceptor                        │  │
│  │  Adds Bearer Token to all requests               │  │
│  └──────────────────────────────────────────────────┘  │
│                    │         │         │         │      │
│         ┌──────────┘         │         │         │      │
│         │                    │         │         │      │
│    ┌────▼────────┐   ┌──────▼────┐  ┌─▼────────┐ │     │
│    │ Auth Service│   │ Ticket    │  │Notification
│    │ (7037)      │   │ Service   │  │Service    │ │     │
│    │             │   │ (7211)    │  │(7138)    │ │     │
│    └─────────────┘   └───────────┘  └──────────┘ │     │
│                                                    │     │
│    ┌──────────────────┐  ┌──────────────────┐   │     │
│    │ Agent Service    │  │ Assignment Service
│    │ (5274)           │  │ (5274)           │   │     │
│    └──────────────────┘  └──────────────────┘   │     │
│                                                    │     │
└─────────────────────────────────────────────────────────┘
```

## 1. Authentication Service

**File**: `src/app/services/auth.service.ts`
**Base URL**: `https://localhost:7037/api/auth`

### Endpoints

#### Register User
```typescript
POST /register
Request: {
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
}
Response: {
  token: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    phoneNumber: string;
    role: 'User' | 'Agent' | 'Admin';
    createdAt: string;
  }
}
```

#### Login
```typescript
POST /login
Request: {
  email: string;
  password: string;
}
Response: {
  token: string;
  user: { /* user object */ }
}
Error (401): {
  message: "Invalid email or password"
}
```

### Service Methods

```typescript
// Register new user
authService.register(data).subscribe(response => {
  // Handle success
});

// Login
authService.login(data).subscribe(response => {
  // Token and user stored in localStorage
});

// Logout
authService.logout(); // Clears local storage

// Get current user
const user = authService.getCurrentUser();

// Get user role
const role = authService.getCurrentUserRole();

// Check if authenticated
if (authService.isAuthenticated()) {
  // User is logged in
}

// Get token
const token = authService.getToken();
```

## 2. Ticket Service

**File**: `src/app/services/ticket.service.ts`
**Base URLs**: 
- Tickets: `https://localhost:7211/api/ticket`
- Responses: `http://localhost:5274/api/ticket-responses`

### Endpoints

#### Create Ticket
```typescript
POST /CreateTicket
Request: {
  title: string;
  description: string;
}
Response: {
  id: string;
  title: string;
  description: string;
  status: 'Open' | 'InProgress' | 'Resolved' | 'Closed';
  created: string;
  updated: string;
}
```

#### Get My Tickets
```typescript
GET /mytickets
Response: {
  tickets: Array<Ticket>;
  totalCount: number;
}
```

#### Get Ticket by ID
```typescript
GET /{id}
Response: {
  id: string;
  title: string;
  description: string;
  status: string;
  created: string;
  updated: string;
  responses: Array<TicketResponse>;
}
```

#### Get Unread Notification Count
```typescript
GET /unread-count
Response: {
  unreadCount: number;
}
```

#### Get Ticket Responses
```typescript
GET /ticket/{ticketId}
Response: Array<{
  id: string;
  ticketId: string;
  ticketTitle: string;
  agentId: string;
  agentName: string;
  content: string;
  createdAt: string;
}>
```

#### Add Response to Ticket
```typescript
POST / (on ticket-responses endpoint)
Request: {
  ticketId: string;
  agentId: string;
  content: string;
}
Response: {
  id: string;
  ticketId: string;
  ticketTitle: string;
  agentId: string;
  agentName: string;
  content: string;
  createdAt: string;
}
```

### Service Methods

```typescript
// Create ticket
ticketService.createTicket(data).subscribe(ticket => {
  // New ticket created
});

// Get user's tickets
ticketService.getMyTickets().subscribe(response => {
  console.log(response.tickets);
});

// Get ticket details
ticketService.getTicketById(id).subscribe(ticket => {
  console.log(ticket);
});

// Get ticket responses
ticketService.getTicketResponses(ticketId).subscribe(responses => {
  console.log(responses);
});

// Add response
ticketService.addResponse(data).subscribe(response => {
  // Response added
});

// Get unread count
ticketService.getUnreadNotificationCount().subscribe(count => {
  console.log(count.unreadCount);
});
```

## 3. Notification Service

**File**: `src/app/services/notification.service.ts`
**Base URL**: `https://localhost:7138/api/notifications`

### Features
- Auto-polls every 30 seconds
- Stores notifications in BehaviorSubject for reactive updates
- Supports multiple notification types with icons

### Endpoints

#### Get All Notifications
```typescript
GET /
Response: {
  notifications: Array<{
    id: string;
    recipientId: string;
    recipientType: string;
    ticketId: string;
    ticketTitle: string;
    type: 'TicketCreated' | 'TicketUpdated' | 'ResponseAdded' | 
          'TicketAssigned' | 'TicketResolved' | 'TicketRejected';
    description: string;
    isRead: boolean;
    createdAt: string;
    readAt?: string;
  }>;
  totalCount: number;
  unreadCount: number;
}
```

#### Mark as Read
```typescript
PUT /{notificationId}/read
Response: any
```

#### Mark All as Read
```typescript
PUT /read-all
Response: any
```

### Service Methods & Observables

```typescript
// Subscribe to notifications
notificationService.notifications$.subscribe(notifications => {
  // React to notification changes
});

// Subscribe to unread count
notificationService.unreadCount$.subscribe(count => {
  // Update badge
});

// Get notifications manually
notificationService.getNotifications().subscribe(response => {
  console.log(response.notifications);
});

// Mark as read
notificationService.markAsRead(notificationId).subscribe(() => {
  // Notification marked as read
});

// Mark all as read
notificationService.markAllAsRead().subscribe(() => {
  // All marked as read
});

// Get notification icon
const icon = notificationService.getNotificationIcon(type);
// Returns emoji icon for notification type
```

## 4. Agent Service

**File**: `src/app/services/agent.service.ts`
**Base URL**: `http://localhost:5274/api/agents`

### Endpoints

#### Create Agent
```typescript
POST /
Request: {
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
  department: string;
}
Response: {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  department: string;
  status: 'Available' | 'Busy' | 'Offline';
  createdAt: string;
  updatedAt: string;
}
```

#### Get All Agents
```typescript
GET /
Response: Array<Agent>
```

#### Get Agent by ID
```typescript
GET /{id}
Response: Agent
```

#### Update Agent Status
```typescript
PATCH /{id}/status
Request: {
  status: 'Available' | 'Busy' | 'Offline';
}
Response: Agent
```

#### Delete Agent
```typescript
DELETE /{id}
Response: any
```

### Service Methods

```typescript
// Create agent
agentService.createAgent(data).subscribe(agent => {
  // Agent created
});

// Get all agents
agentService.getAgents().subscribe(agents => {
  console.log(agents);
});

// Get agent details
agentService.getAgentById(id).subscribe(agent => {
  console.log(agent);
});

// Update status
agentService.updateAgentStatus(id, data).subscribe(agent => {
  // Status updated
});

// Delete agent
agentService.deleteAgent(id).subscribe(() => {
  // Agent deleted
});
```

## 5. Assignment Service

**File**: `src/app/services/assignment.service.ts`
**Base URL**: `http://localhost:5274/api/assignments`

### Endpoints

#### Create Assignment
```typescript
POST /
Request: {
  ticketId: string;
  agentId: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  note: string;
}
Response: {
  id: string;
  ticketId: string;
  agentId: string;
  agentName: string;
  assignedAt: string;
  resolvedAt?: string;
  isActive: boolean;
  notes: string;
}
```

#### Get Open Tickets
```typescript
GET /open
Response: {
  tickets: Array<{
    ticketId: string;
    userId: string;
    title: string;
    status: string;
    createdAt: string;
  }>;
  totalCount: number;
}
```

#### Get Open Ticket by ID
```typescript
GET /open/{id}
Response: {
  ticketId: string;
  userId: string;
  title: string;
  status: string;
  createdAt: string;
}
```

#### Get Agent Assignments
```typescript
GET /agent/{agentId}
Response: {
  assignments: Array<Assignment>;
  totalCount: number;
}
```

#### Resolve Ticket
```typescript
POST /resolve
Request: {
  ticketId: string;
}
Response: any
```

### Service Methods

```typescript
// Create assignment
assignmentService.createAssignment(data).subscribe(assignment => {
  // Ticket assigned
});

// Get open tickets
assignmentService.getOpenTickets().subscribe(response => {
  console.log(response.tickets);
});

// Get open ticket
assignmentService.getOpenTicketById(id).subscribe(ticket => {
  console.log(ticket);
});

// Get agent assignments
assignmentService.getAgentAssignments(agentId).subscribe(response => {
  console.log(response.assignments);
});

// Resolve ticket
assignmentService.resolveTicket(data).subscribe(() => {
  // Ticket resolved
});
```

## Authentication Flow

```
1. User enters credentials → Register/Login Form
2. Frontend sends request → Auth Service
3. Backend validates & returns JWT → stored in localStorage
4. Auth Interceptor adds token to all subsequent requests
5. Backend validates token on each request
6. If token invalid (401) → Interceptor logs out user & redirects to login
7. Token stored as 'auth_token' in localStorage
```

## Error Handling

All services use RxJS error handling:

```typescript
service.method().subscribe({
  next: (data) => {
    // Handle success
  },
  error: (error) => {
    // Handle error
    console.error(error.error?.message || 'Error occurred');
  }
});
```

### Common HTTP Status Codes

- **200**: Success
- **201**: Created
- **400**: Bad Request (validation error)
- **401**: Unauthorized (invalid/expired token)
- **403**: Forbidden (no permission)
- **404**: Not Found
- **500**: Server Error

## CORS Configuration

The frontend runs on `http://localhost:4200` and communicates with multiple backend services. Ensure your backend has CORS enabled for this origin:

```
Allowed Origins: http://localhost:4200
Allowed Methods: GET, POST, PUT, PATCH, DELETE
Allowed Headers: Content-Type, Authorization
```

## Environment Variables

For production, consider moving URLs to environment files:

```typescript
// src/environments/environment.ts
export const environment = {
  auth: 'https://localhost:7037/api/auth',
  ticket: 'https://localhost:7211/api/ticket',
  notification: 'https://localhost:7138/api/notifications',
  agent: 'http://localhost:5274/api/agents',
  assignment: 'http://localhost:5274/api/assignments'
};
```

Then use in services:

```typescript
import { environment } from '../../environments/environment';

constructor(private http: HttpClient) {
  this.apiUrl = environment.auth;
}
```

---

For more information, refer to the component documentation and individual service files.
