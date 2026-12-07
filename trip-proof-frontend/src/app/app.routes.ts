import { Routes } from '@angular/router';
import { Welcome } from './client/pages/welcome/welcome';
import { Login } from './auth/pages/login/login';  
import { Dashboard as ClientDashboard } from './client/pages/dashboard/dashboard';
import { Dashboard as ConseillerDashboard } from './conseiller/pages/dashboard/dashboard';

export const routes: Routes = [

  {
    path: '',
    component: Welcome,
  },

  {
    path: 'login',
    component: Login,
  },

  {
    path: 'client/dashboard',
    component: ClientDashboard,
  },

  {
    path: 'conseiller/dashboard',
    component: ConseillerDashboard,
  },


];
