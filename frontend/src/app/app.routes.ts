import { Routes } from '@angular/router';
import { JobListComponent } from './components/job-list/job-list';
import { JobFormComponent } from './components/job-form/job-form';

export const routes: Routes = [
  { path: 'jobs', component: JobListComponent },
  { path: 'jobs/new', component: JobFormComponent },
  { path: '', redirectTo: '/jobs', pathMatch: 'full' }
];