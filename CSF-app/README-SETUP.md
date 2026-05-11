# Customer Support Ticketing System - Frontend

A comprehensive Angular-based front-end application for a Customer Support Ticketing System that allows users to submit tickets, track their status, and receive responses from support agents.

## Features

### 🎫 User Features
- **Landing Page**: Professional landing page for new visitors
- **Authentication**: Secure sign-up and sign-in with role-based access
- **Ticket Management**:
  - Create support tickets with title and description
  - View all personal tickets with status
  - View detailed ticket information
  - Track ticket updates in real-time
- **Notifications**:
  - Real-time notification panel
  - Unread notification count with badge
  - Notification types: TicketCreated, TicketUpdated, ResponseAdded, TicketAssigned, TicketResolved, TicketRejected
  - Mark notifications as read

### 👥 Admin Features
- **Agent Management**:
  - Create new support agents
  - View all agents with details
  - Update agent status (Available, Busy, Offline)
  - Delete agents
- **Ticket Assignment**:
  - View all open (unassigned) tickets
  - Assign tickets to agents with priority levels
  - Add assignment notes for agents

### 🔧 Agent Features
- **Ticket Management**:
  - View assigned tickets
  - Add responses to tickets
  - Resolve tickets
  - Track ticket history and notes

## Technology Stack

- **Framework**: Angular 21
- **Language**: TypeScript
- **Styling**: SCSS
- **HTTP Client**: Angular HttpClient
- **State Management**: RxJS Observables
- **Form Management**: Reactive Forms
- **Routing**: Angular Router with Guards

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── landing/              # Landing page component
│   │   ├── auth/                 # Login & Register components
│   │   ├── user-dashboard/       # User dashboard with sub-components
│   │   ├── admin-panel/          # Admin panel with sub-components
│   │   ├── agent-dashboard/      # Agent dashboard with sub-components
│   │   └── unauthorized/         # Access denied page
│   ├── services/                 # API services
│   │   ├── auth.service.ts       # Authentication service
│   │   ├── ticket.service.ts     # Ticket management service
│   │   ├── notification.service.ts  # Notification service
│   │   ├── agent.service.ts      # Agent management service
│   │   └── assignment.service.ts # Ticket assignment service
│   ├── guards/                   # Route guards
│   │   ├── auth.guard.ts         # Check if user is authenticated
│   │   ├── role.guard.ts         # Check user role permissions
│   │   └── no-auth.guard.ts      # Prevent authenticated users from accessing auth pages
│   ├── interceptors/             # HTTP interceptors
│   │   └── auth.interceptor.ts   # Add JWT token to requests
│   ├── models/                   # TypeScript interfaces and enums
│   │   ├── auth.model.ts         # Auth types
│   │   ├── ticket.model.ts       # Ticket types
│   │   ├── notification.model.ts # Notification types
│   │   ├── agent.model.ts        # Agent types
│   │   └── assignment.model.ts   # Assignment types
│   ├── app.ts                    # Root component
│   ├── app.routes.ts             # Route configuration
│   └── app.config.ts             # App configuration and providers
├── styles.scss                   # Global styles
└── main.ts                       # App entry point
```

## API Endpoints

### Authentication (https://localhost:7037/api/auth)
- `POST /register` - Register new user
- `POST /login` - Login user

### Tickets (https://localhost:7211/api/ticket)
- `POST /CreateTicket` - Create new ticket
- `GET /mytickets` - Get user's tickets
- `GET /{id}` - Get ticket details
- `GET /unread-count` - Get unread notification count

### Notifications (https://localhost:7138/api/notifications)
- `GET /` - Get all notifications
- `PUT /{id}/read` - Mark notification as read
- `PUT /read-all` - Mark all notifications as read

### Agents (http://localhost:5274/api/agents)
- `POST /` - Create agent
- `GET /` - Get all agents
- `GET /{id}` - Get agent details
- `PATCH /{id}/status` - Update agent status
- `DELETE /{id}` - Delete agent

### Assignments (http://localhost:5274/api/assignments)
- `POST /` - Create assignment
- `GET /open` - Get open tickets
- `GET /open/{id}` - Get open ticket details
- `GET /agent/{agentId}` - Get agent's assignments
- `POST /resolve` - Resolve ticket

### Ticket Responses (http://localhost:5274/api/ticket-responses)
- `GET /ticket/{ticketId}` - Get ticket responses
- `POST /` - Add response to ticket

## Installation & Setup

### Prerequisites
- Node.js (v18+)
- npm (v10+)
- Angular CLI

### Installation Steps

1. **Navigate to project directory**
   ```bash
   cd CSF-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Update API URLs** (if needed)
   - Edit service files in `src/app/services/` to match your backend API URLs

4. **Start the development server**
   ```bash
   npm start
   # or
   ng serve
   ```

5. **Open in browser**
   - Navigate to `http://localhost:4200`

## Usage Guide

### User Workflow
1. **Landing Page**: Visit the landing page to learn about the system
2. **Sign Up**: Create an account with full name, email, phone, and password
3. **Sign In**: Log in with email and password
4. **Dashboard**: View your tickets and create new ones
5. **Create Ticket**: Fill in title and description to submit a support request
6. **Track Status**: Monitor your tickets and receive notifications
7. **View Responses**: See agent responses to your tickets

### Admin Workflow
1. **Admin Panel**: Access admin features after login
2. **Manage Agents**: Create and manage support agents
3. **Assign Tickets**: Assign open tickets to available agents
4. **Track Progress**: Monitor ticket assignments and resolution

### Agent Workflow
1. **Agent Portal**: Access assigned tickets after login
2. **View Assignments**: See all tickets assigned to you
3. **Add Responses**: Provide solutions and updates to customers
4. **Resolve Tickets**: Mark tickets as resolved when complete

## Authentication & Authorization

### Role-Based Access Control

| Role | Access | Routes |
|------|--------|--------|
| **User** | Create tickets, view own tickets, notifications | `/dashboard/*` |
| **Admin** | Manage agents, assign tickets | `/admin/*` |
| **Agent** | Manage assigned tickets, add responses | `/agent/*` |

### Guards
- **AuthGuard**: Checks if user is authenticated
- **RoleGuard**: Checks if user has required role for the route
- **NoAuthGuard**: Prevents authenticated users from accessing auth pages

## HTTP Interceptor

The `AuthInterceptor` automatically:
- Adds JWT token to all HTTP requests (Authorization header)
- Handles 401 unauthorized errors by logging out the user
- Redirects to login page on authentication failure

## Styling

The application uses SCSS for styling with:
- Responsive design for mobile, tablet, and desktop
- Color scheme: Blue/Purple gradient with accent colors
- Card-based layout for better organization
- Smooth transitions and hover effects

## Development

### Build Production Release
```bash
npm run build
# or
ng build --configuration production
```

### Run Tests
```bash
npm test
# or
ng test
```

### Run Linting
```bash
npm run lint
```

## Key Features Implementation

### Real-time Notifications
- NotificationService polls API every 30 seconds
- Displays notification badge with unread count
- Supports multiple notification types with different icons
- Mark as read functionality

### Form Validation
- Reactive forms with built-in validation
- Client-side validation before submission
- Error messages for each validation rule
- Password confirmation validation

### Error Handling
- HTTP interceptor catches 401 errors
- User-friendly error messages
- Automatic logout on authentication failure
- Try-again functionality for failed operations

### Responsive Design
- Mobile-first approach
- Flexbox and CSS Grid layouts
- Hamburger menu on mobile (can be extended)
- Responsive tables that convert to card view on mobile

## Future Enhancements

- [ ] Search and filter functionality
- [ ] Advanced notification preferences
- [ ] Chat/messaging system
- [ ] File attachments for tickets
- [ ] SLA management and tracking
- [ ] Reporting and analytics dashboard
- [ ] Email notifications
- [ ] Dark theme support
- [ ] Multi-language support
- [ ] Two-factor authentication

## Troubleshooting

### CORS Issues
If you encounter CORS errors, ensure your backend API is configured to accept requests from `http://localhost:4200`

### 401 Unauthorized Errors
- Clear browser local storage
- Re-login with correct credentials
- Check if token has expired

### Services Not Responding
- Verify backend server is running
- Check API endpoint URLs in service files
- Check network tab in browser DevTools

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is part of the Customer Support Ticketing System and is for development purposes.

## Support

For issues or questions, please contact the development team or check the project documentation.
