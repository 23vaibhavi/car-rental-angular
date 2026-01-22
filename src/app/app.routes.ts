import { Routes } from '@angular/router';
import { Login } from './Pages/login/login';
import { Header } from './Pages/header/header';
import { Dashboard } from './Pages/dashboard/dashboard';
import { Vehicles } from './Pages/vehicles/vehicles';
import { Booking } from './Pages/booking/booking';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: '',
        component: Header,
        children: [{
            path: 'dashboard',
            component: Dashboard
        },
        {
            path:'vehicles',
            component: Vehicles
        },
        {
            path: 'booking',
            component: Booking
        }
        
        ]
    },

];
