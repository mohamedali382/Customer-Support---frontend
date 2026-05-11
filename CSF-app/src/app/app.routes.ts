import { Routes } from '@angular/router';
import { LandingComponent } from './components/landing/landing.component';
import { LoginComponent } from './components/auth/login.component';
import { RegisterComponent } from './components/auth/register.component';
import { UnauthorizedComponent } from './components/unauthorized/unauthorized.component';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
import { TicketsListComponent } from './components/user-dashboard/tickets-list/tickets-list.component';
import { CreateTicketComponent } from './components/user-dashboard/create-ticket/create-ticket.component';
import { TicketDetailComponent } from './components/user-dashboard/ticket-detail/ticket-detail.component';
import { AdminPanelComponent } from './components/admin-panel/admin-panel.component';
import { ManageAgentsComponent } from './components/admin-panel/manage-agents/manage-agents.component';
import { OpenTicketsComponent } from './components/admin-panel/open-tickets/open-tickets.component';
import { AgentDashboardComponent } from './components/agent-dashboard/agent-dashboard.component';
import { AgentAssignmentsComponent } from './components/agent-dashboard/agent-assignments/agent-assignments.component';
import { ReportsComponent } from './components/admin-panel/reports/reports.component';
import { AuthGuard } from './guards/auth.guard';
import { NoAuthGuard } from './guards/no-auth.guard';
import { RoleGuard } from './guards/role.guard';
import { UserRole } from './models/auth.model';

export const routes: Routes = [
  {
    path: '',
    component: LandingComponent,
    canActivate: [NoAuthGuard]
  },
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [NoAuthGuard]
  },
  {
    path: 'register',
    component: RegisterComponent,
    canActivate: [NoAuthGuard]
  },
  {
    path: 'unauthorized',
    component: UnauthorizedComponent
  },
  {
    path: 'dashboard',
    component: UserDashboardComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: [UserRole.User] },
    children: [
      {
        path: 'tickets',
        component: TicketsListComponent
      },
      {
        path: 'create-ticket',
        component: CreateTicketComponent
      },
      {
        path: 'ticket/:id',
        component: TicketDetailComponent
      },
      {
        path: '',
        redirectTo: 'tickets',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: 'admin',
    component: AdminPanelComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: [UserRole.Admin] },
    children: [
      {
        path: 'agents',
        component: ManageAgentsComponent
      },
      {
        path: 'open-tickets',
        component: OpenTicketsComponent
      },
      {
        path: 'assignments',
        component: OpenTicketsComponent
      },
      {
        path: 'reports',
        component: ReportsComponent
      },
      {
        path: '',
        redirectTo: 'agents',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: 'agent',
    component: AgentDashboardComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: [UserRole.Agent] },
    children: [
      {
        path: 'assignments',
        component: AgentAssignmentsComponent
      },
      {
        path: 'ticket/:id',
        component: TicketDetailComponent
      },
      {
        path: '',
        redirectTo: 'assignments',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
