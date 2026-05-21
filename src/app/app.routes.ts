import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Table } from './table/table';

export const routes: Routes = [
    { path: 'home', component: Home },
    { path: 'table', component: Table }
];
