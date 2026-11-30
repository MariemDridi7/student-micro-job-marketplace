import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // <-- Ajout ici
import { JobService } from '../../services/job';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-job-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './job-list.html',
  styleUrl: './job-list.css'
})
export class JobList implements OnInit {
  jobs: any[] = [];
  isLoading: boolean = true;
  errorMessage: string = '';

  // <-- Ajout de cdr dans le constructeur
  constructor(private jobService: JobService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadJobs();
  }

  loadJobs() {
    this.isLoading = true;
    this.jobService.getJobs().subscribe({
      next: (data) => {
        console.log('✅ Données reçues:', data);
        this.jobs = data;
        this.isLoading = false;
        
        // <-- LA LIGNE MAGIQUE : Force Angular à redessiner l'écran immédiatement
        this.cdr.detectChanges(); 
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = "Erreur de chargement.";
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  deleteJob(id: string) {
    if (confirm('Voulez-vous vraiment supprimer ce job ?')) {
      this.jobService.deleteJob(id).subscribe({
        next: () => {
          this.jobs = this.jobs.filter(j => j._id !== id);
          this.cdr.detectChanges(); // On force aussi ici
        },
        error: (err) => console.error(err)
      });
    }
  }
}