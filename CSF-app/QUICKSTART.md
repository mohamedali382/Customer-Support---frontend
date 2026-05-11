# Quick Start Guide - Customer Support Ticketing System

## 🚀 Getting Started (5 Minutes)

### Prerequisites
```bash
# Check Node.js version (should be v18+)
node --version

# Check npm version (should be v10+)
npm --version
```

### Installation
```bash
# 1. Navigate to project directory
cd CSF-app

# 2. Install dependencies
npm install

# 3. Start development server
npm start

# 4. Open browser to http://localhost:4200
```

## 🧪 Testing the Application

### Test Accounts

Use these credentials to test different user roles:

**User Account**
- Email: `user@example.com`
- Password: `password123`
- Role: User (can create and track tickets)

**Admin Account**
- Email: `admin@example.com`
- Password: `password123`
- Role: Admin (can manage agents and assign tickets)

**Agent Account**
- Email: `agent@example.com`
- Password: `password123`
- Role: Agent (can resolve tickets and add responses)

### Test Scenarios

#### 1. User Creating a Ticket
1. Sign in as User
2. Go to Dashboard → Create Ticket
3. Enter title and description
4. Submit ticket
5. View in My Tickets section

#### 2. Admin Assigning Ticket
1. Sign in as Admin
2. Go to Admin Panel → Open Tickets
3. Select a ticket and agent
4. Set priority and add notes
5. Assign ticket

#### 3. Agent Responding to Ticket
1. Sign in as Agent
2. Go to Agent Portal → My Tickets
3. Select a ticket
4. Click "Add Response"
5. Type response and submit
6. Can resolve ticket when done

#### 4. Viewing Notifications
1. As User, check notification icon
2. See unread count badge
3. Click to open notification panel
4. Click notification to mark as read

## 📁 Important Files

```
src/
├── app/
│   ├── components/         # UI components
│   ├── services/           # API calls
│   ├── guards/             # Route protection
│   ├── interceptors/       # HTTP interceptors
│   ├── models/             # TypeScript types
│   ├── app.routes.ts       # Routes configuration
│   └── app.config.ts       # App providers
├── main.ts                 # Entry point
└── styles.scss             # Global styles
```

## 🔧 Configuration

### API Endpoints
Edit service files if your backend uses different URLs:

```typescript
// src/app/services/auth.service.ts
private authApiUrl = 'https://localhost:7037/api/auth';

// src/app/services/ticket.service.ts
private ticketApiUrl = 'https://localhost:7211/api/ticket';

// src/app/services/notification.service.ts
private notificationApiUrl = 'https://localhost:7138/api/notifications';

// src/app/services/agent.service.ts
private agentApiUrl = 'http://localhost:5274/api/agents';

// src/app/services/assignment.service.ts
private assignmentApiUrl = 'http://localhost:5274/api/assignments';
```

## 🎨 Customization

### Change Colors
Edit `src/styles.scss` and component SCSS files:
```scss
// Primary color
$primary: #667eea;
$secondary: #764ba2;
$accent: #ff6b6b;
```

### Modify Notification Poll Interval
In `src/app/services/notification.service.ts`:
```typescript
// Change 30000 (30 seconds) to desired interval
interval(30000).subscribe(() => {
  this.refreshNotifications();
});
```

## 📱 Browser DevTools

### Check Local Storage
1. Open DevTools (F12)
2. Go to Application → Local Storage
3. Look for:
   - `auth_token`: JWT token
   - `current_user`: User information

### Network Tab
1. Open DevTools
2. Go to Network tab
3. Monitor API requests
4. Check request/response headers and body

## ⚠️ Common Issues

### Blank Page After Login
- Check browser console for errors
- Verify JWT token in local storage
- Check if backend is running

### 404 Errors on API Calls
- Verify backend server is running
- Check API endpoint URLs in services
- Check CORS settings on backend

### Token Expired
- Clear local storage: `localStorage.clear()`
- Log out and log back in
- Check token expiration time

## 🛠️ Development Commands

```bash
# Start dev server
npm start

# Build for production
npm run build

# Run tests
npm test

# Run linting
npm run lint

# Watch for changes and rebuild
npm run watch
```

## 📚 Project Structure Overview

```
Landing Page (Public)
├── Sign In (Public)
└── Sign Up (Public)

User Dashboard (Private - User Role)
├── My Tickets
├── Create Ticket
└── View Ticket Details

Admin Panel (Private - Admin Role)
├── Manage Agents
├── Open Tickets
└── Assign Tickets

Agent Portal (Private - Agent Role)
└── My Assigned Tickets
    ├── Add Response
    └── Resolve Ticket
```

## 🔐 Security Notes

1. **JWT Token Storage**: Stored in localStorage (can be enhanced with HttpOnly cookies)
2. **HTTPS**: Use HTTPS in production
3. **Token Expiration**: Implement token refresh mechanism
4. **CORS**: Configure properly on backend
5. **Input Validation**: All inputs are validated on client-side

## 📞 Getting Help

1. Check component templates for UI structure
2. Review service files for API integration
3. Check route guards for access control
4. Review models for data structures
5. Check component TypeScript for business logic

## 🎯 Next Steps

1. **Run the application** and test basic flows
2. **Review the code structure** to understand architecture
3. **Customize styling** to match your brand
4. **Update API endpoints** to point to your backend
5. **Test all user roles** to verify functionality

---

Happy coding! 🚀
