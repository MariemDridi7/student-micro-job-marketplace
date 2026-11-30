import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { JobService } from '../../services/job';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-job-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './job-form.html',
  styleUrl: './job-form.css'
})
export class JobFormComponent {
  jobForm: FormGroup;

  constructor(private fb: FormBuilder, private jobService: JobService, private router: Router) {
    this.jobForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(20)]],
      budget: ['', [Validators.required, Validators.min(5)]],
      deadline: ['', Validators.required],
      category: ['other']
    });
  }

  onSubmit() {
    if (this.jobForm.valid) {
      // On récupère les données du formulaire
      const jobData = { ...this.jobForm.value };
      
      // On convertit la date en format standard
      if (jobData.deadline) {
        jobData.deadline = new Date(jobData.deadline).toISOString();
      }

      // On envoie au backend
      this.jobService.createJob(jobData).subscribe({
        next: () => this.router.navigate(['/jobs']),
        error: (err) => {
          console.error(err); 
          alert('Erreur : ' + (err.error?.message || 'Erreur inconnue')); 
        }
      });
    }
  }
}