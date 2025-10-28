import { Routes } from '@angular/router';
import { SignUpComponent } from './pages/signup/signup.component';
import { UserComponent } from './pages/user/user.component';
import { AuthGuard } from './services/auth-guards.service';
import { DefaultLoginLayoutComponent } from './components/default-login-layout/default-login-layout.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: DefaultLoginLayoutComponent,
  },
  {
    path: 'signup',
    component: SignUpComponent,
  },

  {
    path: "User",
    component: UserComponent,
    canActivate: [AuthGuard]
  }
];
