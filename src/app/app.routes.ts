import { Routes } from '@angular/router';
import { Developer } from './developer/developer';
import { Home } from './home/home';

export const routes: Routes = [
    {path: '', redirectTo: '/home', pathMatch: 'full'},
    {path: 'home', component: Home},
    {path: 'developer', component: Developer}

];
