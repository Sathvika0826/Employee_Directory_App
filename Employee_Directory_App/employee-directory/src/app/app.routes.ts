import { Routes } from '@angular/router';
import { EmployeeListComponent } from './pages/employee-list/employee-list';
import { EmployeeFormComponent } from './pages/employee-form/employee-form';
import { EmployeeDetailComponent } from './pages/employee-detail/employee-detail';

export const routes: Routes = [
    { path: '', component: EmployeeListComponent },
    { path: 'add', component: EmployeeFormComponent },
    { path: 'edit/:id', component: EmployeeFormComponent },
    { path: 'detail/:id', component: EmployeeDetailComponent },
    { path: '**', redirectTo: '' }
];
