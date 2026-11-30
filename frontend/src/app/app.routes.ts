import { Routes } from '@angular/router';
import { JobList } from './components/job-list/job-list';
import { JobFormComponent } from './components/job-form/job-form';

export const routes: Routes = [
  { path: 'jobs', component: JobList },
  { path: 'jobs/new', component: JobFormComponent },
  { path: '', redirectTo: '/jobs/new', pathMatch: 'full' } 
];