# Component Reference Guide

## Complete Component Structure

### 📊 File Structure
```
src/app/
├── components/
│   ├── landing/
│   │   ├── landing.component.ts
│   │   ├── landing.component.html
│   │   └── landing.component.scss
│   ├── auth/
│   │   ├── login.component.ts
│   │   ├── login.component.html
│   │   ├── login.component.scss
│   │   ├── register.component.ts
│   │   ├── register.component.html
│   │   └── register.component.scss
│   ├── unauthorized/
│   │   └── unauthorized.component.ts
│   ├── user-dashboard/
│   │   ├── user-dashboard.component.ts
│   │   ├── user-dashboard.component.html
│   │   ├── user-dashboard.component.scss
│   │   ├── tickets-list/
│   │   │   ├── tickets-list.component.ts
│   │   │   ├── tickets-list.component.html
│   │   │   └── tickets-list.component.scss
│   │   ├── create-ticket/
│   │   │   ├── create-ticket.component.ts
│   │   │   ├── create-ticket.component.html
│   │   │   └── create-ticket.component.scss
│   │   └── ticket-detail/
│   │       ├── ticket-detail.component.ts
│   │       ├── ticket-detail.component.html
│   │       └── ticket-detail.component.scss
│   ├── admin-panel/
│   │   ├── admin-panel.component.ts
│   │   ├── admin-panel.component.html
│   │   ├── admin-panel.component.scss
│   │   ├── manage-agents/
│   │   │   ├── manage-agents.component.ts
│   │   │   ├── manage-agents.component.html
│   │   │   └── manage-agents.component.scss
│   │   └── open-tickets/
│   │       ├── open-tickets.component.ts
│   │       ├── open-tickets.component.html
│   │       └── open-tickets.component.scss
│   └── agent-dashboard/
│       ├── agent-dashboard.component.ts
│       ├── agent-dashboard.component.html
│       ├── agent-dashboard.component.scss
│       └── agent-assignments/
│           ├── agent-assignments.component.ts
│           ├── agent-assignments.component.html
│           └── agent-assignments.component.scss
├── services/
│   ├── auth.service.ts
│   ├── ticket.service.ts
│   ├── notification.service.ts
│   ├── agent.service.ts
│   └── assignment.service.ts
├── guards/
│   ├── auth.guard.ts
│   ├── role.guard.ts
│   └── no-auth.guard.ts
├── interceptors/
│   └── auth.interceptor.ts
├── models/
│   ├── auth.model.ts
│   ├── ticket.model.ts
│   ├── notification.model.ts
│   ├── agent.model.ts
│   └── assignment.model.ts
├── app.ts
├── app.routes.ts
└── app.config.ts
```

## Component Details

### 1. Landing Component
**Route**: `/`
**Access**: Public (no auth required)
**Purpose**: Welcome page with system features and call-to-action buttons

```typescript
selector: 'app-landing'
imports: [RouterLink, CommonModule]
```

**Features**:
- Hero section with introduction
- Features grid (4 features)
- Call-to-action section
- Sign In / Sign Up buttons
- Responsive design

### 2. Login Component
**Route**: `/login`
**Access**: Public (no auth required, redirects if already logged in)
**Purpose**: User authentication

```typescript
selector: 'app-login'
imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink]
```

**Features**:
- Email and password input
- Form validation
- Error message display
- Loading state
- Auto-redirect based on user role

### 3. Register Component
**Route**: `/register`
**Access**: Public (no auth required)
**Purpose**: User registration

```typescript
selector: 'app-register'
imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink]
```

**Features**:
- Full Name, Email, Phone, Password inputs
- Password confirmation validation
- Form validation with error messages
- Success message and auto-redirect
- Loading state

### 4. User Dashboard Component (Layout)
**Route**: `/dashboard`
**Access**: Protected (User role only)
**Purpose**: Main container for user features

```typescript
selector: 'app-user-dashboard'
imports: [CommonModule, RouterLink, RouterOutlet]
```

**Features**:
- Sidebar navigation
- User info display
- Notification panel
- Unread notification badge
- Logout button
- Nested routing for sub-components

**Child Routes**:
- `/dashboard/tickets` → TicketsListComponent
- `/dashboard/create-ticket` → CreateTicketComponent
- `/dashboard/ticket/:id` → TicketDetailComponent

### 5. Tickets List Component
**Route**: `/dashboard/tickets`
**Access**: Protected (User role)
**Purpose**: Display user's tickets in table format

```typescript
selector: 'app-tickets-list'
imports: [CommonModule, RouterLink]
```

**Features**:
- Table view of all user tickets
- Status indicators with icons
- Created/Updated dates
- View button for each ticket
- Loading state
- Empty state message
- "Create Ticket" button

**Data Displayed**:
- Ticket ID
- Title
- Status (Open, InProgress, Resolved, Closed)
- Created date
- Updated date

### 6. Create Ticket Component
**Route**: `/dashboard/create-ticket`
**Access**: Protected (User role)
**Purpose**: Form to create new support ticket

```typescript
selector: 'app-create-ticket'
imports: [CommonModule, FormsModule, ReactiveFormsModule]
```

**Features**:
- Title input (min 5 chars)
- Description textarea (min 10 chars)
- Form validation
- Loading state
- Success message with auto-redirect
- Cancel button

### 7. Ticket Detail Component
**Route**: `/dashboard/ticket/:id`
**Access**: Protected (User role)
**Purpose**: Display individual ticket and responses

```typescript
selector: 'app-ticket-detail'
imports: [CommonModule]
```

**Features**:
- Ticket information display
- Status badge with icon
- Full description view
- All responses from agents
- Agent name and response date
- Back button to ticket list
- Loading state

### 8. Unauthorized Component
**Route**: `/unauthorized`
**Access**: Public
**Purpose**: Show access denied message

```typescript
selector: 'app-unauthorized'
imports: [RouterLink, CommonModule]
```

**Features**:
- Error message
- Explanation text
- Go back home button

### 9. Admin Panel Component (Layout)
**Route**: `/admin`
**Access**: Protected (Admin role only)
**Purpose**: Main container for admin features

```typescript
selector: 'app-admin-panel'
imports: [CommonModule, RouterLink, RouterOutlet]
```

**Features**:
- Sidebar with admin navigation
- Admin welcome message
- Nested routing
- Logout button

**Child Routes**:
- `/admin/agents` → ManageAgentsComponent
- `/admin/open-tickets` → OpenTicketsComponent
- `/admin/assignments` → OpenTicketsComponent

### 10. Manage Agents Component
**Route**: `/admin/agents`
**Access**: Protected (Admin role)
**Purpose**: Manage support agents

```typescript
selector: 'app-manage-agents'
imports: [CommonModule, FormsModule]
```

**Features**:
- Add new agent form with collapsible UI
- Table of all agents
- Agent status selector (Available, Busy, Offline)
- Delete agent button
- Form validation
- Loading states
- Success/Error messages

**Form Fields**:
- Name
- Email
- Password
- Phone Number
- Department

### 11. Open Tickets Component
**Route**: `/admin/open-tickets`
**Access**: Protected (Admin role)
**Purpose**: Assign tickets to agents

```typescript
selector: 'app-open-tickets'
imports: [CommonModule, FormsModule]
```

**Features**:
- Ticket dropdown selector
- Agent dropdown selector
- Priority selector (Low, Medium, High, Critical)
- Notes textarea
- Assign button
- List of available open tickets
- Loading state

**Form Fields**:
- Select Ticket
- Select Agent
- Priority
- Notes

### 12. Agent Dashboard Component (Layout)
**Route**: `/agent`
**Access**: Protected (Agent role only)
**Purpose**: Main container for agent features

```typescript
selector: 'app-agent-dashboard'
imports: [CommonModule, RouterLink, RouterOutlet]
```

**Features**:
- Sidebar navigation
- Agent info display
- Logout button
- Nested routing

**Child Routes**:
- `/agent/assignments` → AgentAssignmentsComponent

### 13. Agent Assignments Component
**Route**: `/agent/assignments`
**Access**: Protected (Agent role)
**Purpose**: Display assigned tickets and manage responses

```typescript
selector: 'app-agent-assignments'
imports: [CommonModule, FormsModule, ReactiveFormsModule]
```

**Features**:
- Card-based ticket display
- Add response form (collapsible)
- Resolve button
- Assignment info display
- Response textarea with validation
- Loading states
- Empty state

**Card Contents**:
- Ticket ID
- Assigned/Resolved dates
- Status
- Assignment notes
- Action buttons

## Service Integrations

### Components using AuthService:
- LoginComponent
- RegisterComponent
- UserDashboardComponent
- AdminPanelComponent
- AgentDashboardComponent

### Components using TicketService:
- TicketsListComponent
- CreateTicketComponent
- TicketDetailComponent
- AgentAssignmentsComponent

### Components using NotificationService:
- UserDashboardComponent

### Components using AgentService:
- ManageAgentsComponent
- OpenTicketsComponent

### Components using AssignmentService:
- OpenTicketsComponent
- AgentAssignmentsComponent

## Styling Architecture

### Global Styles
- `src/styles.scss`: Contains global resets and utility styles
- Color scheme: Blue/Purple gradient with red accent
- Responsive breakpoints at 1024px and 768px

### Component Styles
- Each component has scoped SCSS file
- Consistent spacing and typography
- Hover effects and transitions
- Mobile-first responsive design

## Route Guard Flow

```
Public Routes (no guard needed):
├── / (Landing)
├── /login (NoAuthGuard)
├── /register (NoAuthGuard)
└── /unauthorized

Protected Routes:
├── /dashboard/* (AuthGuard + RoleGuard [User])
├── /admin/* (AuthGuard + RoleGuard [Admin])
└── /agent/* (AuthGuard + RoleGuard [Agent])
```

## Data Flow Example: Create Ticket

```
1. User fills form in CreateTicketComponent
2. Form submission triggers onSubmit()
3. TicketService.createTicket() called with form data
4. AuthInterceptor adds JWT token
5. POST request to backend
6. Success → redirect to /dashboard/tickets
7. TicketsListComponent loads tickets
8. TicketService.getMyTickets() retrieves list
9. Tickets displayed in table
```

## Common Component Patterns

### Form Validation
```typescript
ticketForm: FormGroup;
submitted = false;

onSubmit(): void {
  this.submitted = true;
  if (this.ticketForm.invalid) return;
  // API call
}
```

### API Error Handling
```typescript
service.method().subscribe({
  next: (data) => { /* success */ },
  error: (error) => { this.error = error.error?.message; }
});
```

### Observable Subscription
```typescript
unreadCount$ = this.notificationService.unreadCount$;
// Use in template with | async pipe
{{ unreadCount$ | async }}
```

### Conditional Rendering
```html
<div *ngIf="loading">Loading...</div>
<div *ngIf="error && !loading" class="alert">{{ error }}</div>
<div *ngIf="!loading && items.length > 0">
  <!-- Content -->
</div>
```

## Performance Considerations

1. **Notification Polling**: Every 30 seconds (configurable)
2. **Component Lazy Loading**: Routes support lazy loading (can be implemented)
3. **OnPush Change Detection**: Can be added to optimize performance
4. **Unsubscribe Pattern**: Consider using takeUntil() for cleanup
5. **HTTP Caching**: Can implement with HttpClient caching strategy

## Accessibility Notes

- Semantic HTML used throughout
- Form labels properly associated with inputs
- Buttons have descriptive text
- Icons paired with text labels
- Color contrast meets WCAG standards
- Keyboard navigation supported

## Testing Recommendations

### Unit Tests
- Component initialization
- Form validation
- API call handling
- Error scenarios

### E2E Tests
- User registration flow
- Login and dashboard access
- Ticket creation and viewing
- Agent assignment workflow
- Role-based access control

### Component Test Example
```typescript
it('should create ticket', () => {
  component.ticketForm.setValue({
    title: 'Test',
    description: 'Test description'
  });
  component.onSubmit();
  expect(ticketService.createTicket).toHaveBeenCalled();
});
```

---

For more details, refer to individual component TypeScript files and templates.
